import { describe, expect, it } from "vitest";
import { FetchError } from "../../fetch";
import { isForbiddenError, isNotFoundError } from "./fetchErrorHelper";

describe("resource error classifiers", () => {
	it.each([
		[new FetchError(404, {}), true, false],
		[new FetchError(403, {}), false, true],
		[new FetchError(400, {}), false, false],
		[new FetchError(500, {}), false, false],
		[new Error("network"), false, false],
		[null, false, false],
		[undefined, false, false],
	])("classifies %o (not found: %s, forbidden: %s)", (error, notFound, forbidden) => {
		expect(isNotFoundError(error)).toBe(notFound);
		expect(isForbiddenError(error)).toBe(forbidden);
	});
});
