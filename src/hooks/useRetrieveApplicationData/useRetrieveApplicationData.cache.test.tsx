import { useQueryClient } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../tests";
import {
	RETRIEVE_APPLICATION_DATA_QUERY_KEY,
	useRetrieveApplicationData,
} from "./useRetrieveApplicationData";

const BODY = {
	data: { categories: [], orderStatuses: [], roles: [] },
	metadata: { correlationId: "c-1" },
};
const JSON_HEADERS = { "Content-Type": "application/json" };

describe("useRetrieveApplicationData cache", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("stays fresh after loading, so a refetch of stale queries sends no second request", async () => {
		const fetchSpy = vi
			.spyOn(globalThis, "fetch")
			.mockImplementation(
				async () => new Response(JSON.stringify(BODY), { headers: JSON_HEADERS }),
			);
		const { result } = renderHook(
			() => ({ client: useQueryClient(), query: useRetrieveApplicationData() }),
			{ wrapper: TestProviders },
		);

		await waitFor(() => expect(result.current.query.isSuccess).toBe(true));
		expect(result.current.query.isStale).toBe(false);

		await act(() =>
			result.current.client.refetchQueries({
				queryKey: [RETRIEVE_APPLICATION_DATA_QUERY_KEY],
				stale: true,
			}),
		);
		expect(fetchSpy).toHaveBeenCalledTimes(1);
	});
});
