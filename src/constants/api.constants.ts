/** Fetch namespace registered by the host FetchProvider and used by every endpoint hook. */
export const API_NAMESPACE = "acmeApi";

export const HTTP_STATUS = {
	ok: 200,
	badRequest: 400,
	unauthorized: 401,
	forbidden: 403,
	notFound: 404,
	internalServerError: 500,
} as const;

const MILLISECONDS_PER_MINUTE = 60_000;
const REFERENCE_DATA_STALE_MINUTES = 30;

/**
 * Freshness (ms) of reference data that almost never changes (categories, order statuses, roles).
 * Product and order queries keep the global cache settings.
 */
export const REFERENCE_DATA_STALE_TIME_MS = REFERENCE_DATA_STALE_MINUTES * MILLISECONDS_PER_MINUTE;
