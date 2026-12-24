import { afterEach, describe, expect, it } from "vitest";
import { TEST_API_BASE_URL } from "../tests";
import { MOCK_ERROR_PARAM } from "./mockResponse";
import { SHARED_OPERATIONS } from "./shared.operations";

const post = async (operation: string, languageCode?: string) => {
	const response = await fetch(`${TEST_API_BASE_URL}/api/rpc/${operation}`, {
		body: JSON.stringify({ data: undefined, metadata: { languageCode } }),
		headers: { "Content-Type": "application/json" },
		method: "POST",
	});
	return { body: (await response.json()) as unknown, status: response.status };
};

describe("sharedHandlers", () => {
	afterEach(() => {
		window.history.pushState({}, "", "/");
	});

	it.each([
		["PT", "Livros"],
		["EN", "Books"],
		[undefined, "Livros"],
	])("localizes application data for languageCode=%s", async (languageCode, booksName) => {
		const { body, status } = await post(SHARED_OPERATIONS.retrieveApplicationData, languageCode);

		expect(status).toBe(200);
		expect(body).toMatchObject({
			data: { categories: expect.arrayContaining([{ id: "books", name: booksName }]) },
			metadata: { correlationId: expect.any(String) },
		});
	});

	it("returns a fresh correlation id on every response", async () => {
		const first = await post(SHARED_OPERATIONS.retrieveEmployeeData);
		const second = await post(SHARED_OPERATIONS.retrieveEmployeeData);

		expect(first.body).not.toEqual(second.body);
		expect(first.body).toMatchObject({ data: { name: "Ana Silva" } });
	});

	it("forces a 500 only on the operation named by ?mockError", async () => {
		window.history.pushState(
			{},
			"",
			`/?${MOCK_ERROR_PARAM}=${SHARED_OPERATIONS.retrieveEmployeeData}`,
		);

		const failed = await post(SHARED_OPERATIONS.retrieveEmployeeData);
		const other = await post(SHARED_OPERATIONS.retrieveApplicationData);

		expect(failed.status).toBe(500);
		expect(failed.body).toMatchObject({
			metadata: { correlationId: expect.any(String), errors: [{ code: "MOCK_FORCED_ERROR" }] },
		});
		expect(other.status).toBe(200);
	});
});
