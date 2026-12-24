import type { Pagination } from "../types";

const POSITIVE_INTEGER = /^[1-9]\d*$/;
const NO_PAGES = 0;

/** Positive integer from a query parameter ("42" → 42); anything else → undefined. */
export const toPositiveInteger = (value: string | null): number | undefined =>
	value && POSITIVE_INTEGER.test(value) ? Number(value) : undefined;

/** Number of pages of a paginated response (0 when empty). */
export const toTotalPages = ({ pageSize, totalItems }: Pagination) =>
	pageSize > NO_PAGES ? Math.ceil(totalItems / pageSize) : NO_PAGES;
