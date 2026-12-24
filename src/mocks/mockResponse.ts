import { delay, HttpResponse, http } from "msw";
import { z } from "zod";
import { HTTP_STATUS } from "../constants";
import { toRpcPath } from "../fetch";
import { decodeSessionToken, type SessionClaims } from "../store";

const MOCK_LATENCY_MS = 300;
// Vitest exposes import.meta.env.VITEST; Rsbuild builds leave it undefined.
const isVitest: unknown = import.meta.env.VITEST;

/** Simulated latency of the mock API; none under Vitest. */
export const MOCK_DELAY_MS = isVitest ? 0 : MOCK_LATENCY_MS;

/** Page query parameter that forces a 500 on one operation: ?mockError=<Operation>. */
export const MOCK_ERROR_PARAM = "mockError";

/** Request header that carries the session token. */
export const AUTHORIZATION_HEADER = "Authorization";

const MOCK_ERROR_CODE = "MOCK_FORCED_ERROR";
const MOCK_ERROR_MESSAGE = "Forced error (mock)";
const VALIDATION_ERROR_CODE = "VALIDATION_ERROR";

export type MockErrorEntry = { code: string; message: string };

/**
 * Parsed RPC body, the request URL (base for service-to-service calls between mock APIs), the raw
 * Authorization header (forwarded on those calls) and the session it decodes to.
 */
export type RpcRequest = {
	authorization?: string;
	data: unknown;
	languageCode?: string;
	session?: SessionClaims;
	url: string;
};

const rpcBodySchema = z.object({
	data: z.unknown().optional(),
	metadata: z.object({ languageCode: z.string().optional() }).optional(),
});

const createCorrelationId = () => crypto.randomUUID();

/** Successful RPC envelope with a fresh correlation id. */
export const mockResponse = <T>(data: T, status: number = HTTP_STATUS.ok) =>
	HttpResponse.json({ data, metadata: { correlationId: createCorrelationId() } }, { status });

/** Error RPC envelope with a fresh correlation id. */
export const mockError = (status: number, errors: MockErrorEntry[] = []) =>
	HttpResponse.json({ metadata: { correlationId: createCorrelationId(), errors } }, { status });

/** 400 with the zod issues of an invalid input. */
export const mockValidationError = (error: z.ZodError) =>
	mockError(
		HTTP_STATUS.badRequest,
		error.issues.map((issue) => ({ code: VALIDATION_ERROR_CODE, message: issue.message })),
	);

const shouldForceError = (operation: string) =>
	new URLSearchParams(globalThis.location?.search ?? "").get(MOCK_ERROR_PARAM) === operation;

const readRpcRequest = async (request: Request): Promise<RpcRequest> => {
	const authorization = request.headers.get(AUTHORIZATION_HEADER) ?? undefined;
	const session = decodeSessionToken(authorization);
	const json: unknown = await request.json().catch(() => ({}));
	const parsed = rpcBodySchema.safeParse(json);
	return parsed.success
		? {
				authorization,
				data: parsed.data.data,
				languageCode: parsed.data.metadata?.languageCode,
				session,
				url: request.url,
			}
		: { authorization, data: undefined, session, url: request.url };
};

/** MSW handler for an RPC operation (POST to its toRpcPath) with latency and the ?mockError switch. */
export const rpcHandler = (
	operation: string,
	resolve: (request: RpcRequest) => Response | Promise<Response>,
) =>
	http.post(`*${toRpcPath(operation)}`, async ({ request }) => {
		await delay(MOCK_DELAY_MS);
		if (shouldForceError(operation)) {
			return mockError(HTTP_STATUS.internalServerError, [
				{ code: MOCK_ERROR_CODE, message: MOCK_ERROR_MESSAGE },
			]);
		}
		return resolve(await readRpcRequest(request));
	});
