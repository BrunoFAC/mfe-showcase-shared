import { describe, expect, it } from "vitest";
import { prepareApiRequest } from "./prepareApiRequest";

describe("prepareApiRequest", () => {
	it("adds the bearer token and the upper-case language metadata, keeping body and headers", () => {
		const prepared = prepareApiRequest(
			{ body: { data: { page: 1 } }, headers: { Accept: "application/json" } },
			{ language: "pt", token: "abc" },
		);

		expect(prepared).toEqual({
			body: { data: { page: 1 }, metadata: { languageCode: "PT" } },
			headers: { Accept: "application/json", Authorization: "Bearer abc" },
		});
	});

	it("sends an empty bearer when there is no token", () => {
		const prepared = prepareApiRequest(
			{ body: undefined, headers: {} },
			{ language: "en", token: null },
		);

		expect(prepared.headers.Authorization).toBe("Bearer ");
		expect(prepared.body).toEqual({ metadata: { languageCode: "EN" } });
	});
});
