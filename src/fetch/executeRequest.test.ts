import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { executeRequest } from "./executeRequest";
import { FetchError } from "./fetchError";
import { registerFetchNamespace } from "./fetchRegistry";

const NAMESPACE = "executeRequestTest";
const BASE_URL = "https://api.example.com";
const PATH = "/api/rpc/Test";

const handlers = {
	onRequestEnd: vi.fn(),
	onRequestPrepare: vi.fn((parts: { body: unknown; headers: Record<string, string> }) => ({
		body: { ...(parts.body as object), metadata: { languageCode: "PT" } },
		headers: { ...parts.headers, Authorization: "Bearer token" },
	})),
	onRequestStart: vi.fn(),
};

const fetchMock = vi.fn<typeof fetch>();

const lastCall = () => {
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	return { init, url };
};

describe("executeRequest", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.stubGlobal("fetch", fetchMock);
		registerFetchNamespace(NAMESPACE, {
			configs: {
				baseUrl: BASE_URL,
				cache: { cacheTime: 0, staleTime: 0 },
				headers: { "X-App": "acme" },
			},
			handlers,
		});
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("applies the prepare handler to the envelope and headers", async () => {
		fetchMock.mockResolvedValue(new Response(JSON.stringify({ data: 1 }), { status: 200 }));

		const result = await executeRequest({
			data: { id: 7 },
			method: "POST",
			namespace: NAMESPACE,
			path: PATH,
		});

		const { init, url } = lastCall();
		expect(result).toEqual({ data: 1 });
		expect(url).toBe(`${BASE_URL}${PATH}`);
		expect(JSON.parse(String(init?.body))).toEqual({
			data: { id: 7 },
			metadata: { languageCode: "PT" },
		});
		expect(init?.headers).toMatchObject({
			Authorization: "Bearer token",
			"Content-Type": "application/json",
			"X-App": "acme",
		});
	});

	it.each([true, false])(
		"reports loading start and end with showLoading=%s",
		async (showLoading) => {
			fetchMock.mockResolvedValue(new Response("", { status: 200 }));

			await executeRequest({ method: "POST", namespace: NAMESPACE, path: PATH, showLoading });

			expect(handlers.onRequestStart).toHaveBeenCalledWith({ showLoading });
			expect(handlers.onRequestEnd).toHaveBeenCalledWith({ showLoading });
		},
	);

	it("throws a FetchError with the parsed body and still ends the loader", async () => {
		const body = { metadata: { correlationId: "abc" } };
		fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status: 500 }));

		const error = await executeRequest({ method: "POST", namespace: NAMESPACE, path: PATH }).catch(
			(caught: unknown) => caught,
		);

		expect(error).toBeInstanceOf(FetchError);
		expect(error).toMatchObject({ body, status: 500 });
		expect(handlers.onRequestEnd).toHaveBeenCalledTimes(1);
	});

	it("keeps a non-JSON error body as text and an empty body as undefined", async () => {
		fetchMock.mockResolvedValueOnce(new Response("Bad gateway", { status: 502 }));
		await expect(
			executeRequest({ method: "POST", namespace: NAMESPACE, path: PATH }),
		).rejects.toMatchObject({ body: "Bad gateway", status: 502 });

		fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(
			executeRequest({ method: "POST", namespace: NAMESPACE, path: PATH }),
		).resolves.toBeUndefined();
	});

	it("sends no body on GET", async () => {
		fetchMock.mockResolvedValue(new Response("{}", { status: 200 }));

		await executeRequest({ data: { id: 1 }, method: "GET", namespace: NAMESPACE, path: PATH });

		expect(lastCall().init?.body).toBeUndefined();
	});

	it("rejects when the namespace was never registered", async () => {
		await expect(
			executeRequest({ method: "POST", namespace: "unknownNamespace", path: PATH }),
		).rejects.toThrow('Fetch namespace "unknownNamespace" is not registered by a FetchProvider');
	});
});
