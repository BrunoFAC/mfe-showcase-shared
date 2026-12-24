import { describe, expect, it } from "vitest";
import { FetchError } from "../../fetch";
import { getErrorDetails, getErrorToastContent, shouldShowErrorToast } from "./fetchErrorHelper";

const t = (key: string, options?: Record<string, string>) =>
	options ? `${key}:${Object.values(options).join(",")}` : key;

const FULL_BODY = {
	metadata: { correlationId: "corr-1", errors: [{ code: "E42", message: "Name is taken" }] },
};

describe("getErrorDetails", () => {
	it.each([
		[FULL_BODY, { code: "E42", correlationId: "corr-1", message: "Name is taken" }],
		[
			{ metadata: { correlationId: "corr-2" } },
			{ code: undefined, correlationId: "corr-2", message: undefined },
		],
		[
			{ metadata: { correlationId: "corr-3", errors: [] } },
			{ code: undefined, correlationId: "corr-3", message: undefined },
		],
		[undefined, {}],
		["Bad gateway", {}],
		[{ metadata: {} }, {}],
	])("reads %o", (body, expected) => {
		expect(getErrorDetails(body)).toEqual(expected);
	});
});

describe("getErrorToastContent", () => {
	it("uses the service message as title and code + correlation id as description", () => {
		expect(getErrorToastContent(FULL_BODY, t)).toEqual({
			message: "toasts.error.code:E42 · toasts.error.correlationId:corr-1",
			title: "Name is taken",
		});
	});

	it("falls back to the generic title and no description", () => {
		expect(getErrorToastContent(undefined, t)).toEqual({
			message: undefined,
			title: "toasts.error.title",
		});
	});
});

describe("shouldShowErrorToast", () => {
	it.each([
		[400, true],
		[401, false],
		[403, true],
		[500, true],
	])("status %i → %s", (status, expected) => {
		expect(shouldShowErrorToast(new FetchError(status, undefined))).toBe(expected);
	});
});
