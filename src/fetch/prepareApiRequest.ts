import type { FetchRequestParts } from "./fetch.types";

const BEARER_PREFIX = "Bearer ";
const NO_TOKEN = "";

export type ApiRequestContext = { language: string; token: string | null };

/** Adds the session token and the language metadata every RPC request carries (§15). */
export const prepareApiRequest = (
	{ body, headers }: FetchRequestParts,
	{ language, token }: ApiRequestContext,
): FetchRequestParts => ({
	body: { ...(body as object), metadata: { languageCode: language.toUpperCase() } },
	headers: { ...headers, Authorization: `${BEARER_PREFIX}${token ?? NO_TOKEN}` },
});
