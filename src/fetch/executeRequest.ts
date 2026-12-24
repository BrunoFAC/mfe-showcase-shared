import type { FetchRequest } from "./fetch.types";
import { FetchError } from "./fetchError";
import { getFetchNamespace } from "./fetchRegistry";

const JSON_HEADERS = { Accept: "application/json", "Content-Type": "application/json" };
const METHOD_WITHOUT_BODY = "GET";

const readBody = async (response: Response): Promise<unknown> => {
	const text = await response.text();
	if (!text) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
};

/** Runs one request through the namespace handlers: prepare → loader → fetch → error envelope. */
export const executeRequest = async <TInput, TOutput>(
	{ data, method, namespace, path, showLoading = false }: FetchRequest<TInput>,
	signal?: AbortSignal,
): Promise<TOutput> => {
	const { configs, handlers } = getFetchNamespace(namespace);
	const initial = { body: { data }, headers: { ...JSON_HEADERS, ...configs.headers } };
	const { body, headers } = handlers.onRequestPrepare?.(initial) ?? initial;

	handlers.onRequestStart?.({ showLoading });
	try {
		const response = await fetch(`${configs.baseUrl}${path}`, {
			body: method === METHOD_WITHOUT_BODY ? undefined : JSON.stringify(body),
			headers,
			method,
			signal,
		});
		const responseBody = await readBody(response);
		if (!response.ok) throw new FetchError(response.status, responseBody);
		return responseBody as TOutput;
	} finally {
		handlers.onRequestEnd?.({ showLoading });
	}
};
