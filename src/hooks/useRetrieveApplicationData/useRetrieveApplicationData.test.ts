import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { REFERENCE_DATA_STALE_TIME_MS } from "../../constants";
import { useRetrieveApplicationData } from "./useRetrieveApplicationData";

const mocks = vi.hoisted(() => ({ useFetchQuery: vi.fn() }));

vi.mock("../../fetch", async (importOriginal) => ({
	...(await importOriginal<typeof import("../../fetch")>()),
	useFetchQuery: mocks.useFetchQuery,
}));

describe("useRetrieveApplicationData", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mocks.useFetchQuery.mockReturnValue({});
	});

	it("calls the RetrieveApplicationData endpoint of the API namespace", () => {
		renderHook(() => useRetrieveApplicationData());
		expect(mocks.useFetchQuery.mock.calls[0]?.[0]).toMatchObject({
			key: "retrieveApplicationData",
			method: "POST",
			namespace: "acmeApi",
			path: "/api/rpc/RetrieveApplicationData",
		});
	});

	it("propagates errors to the global toast handler", () => {
		renderHook(() => useRetrieveApplicationData());
		expect(mocks.useFetchQuery.mock.calls[0]?.[0].onError()).toBe(true);
	});

	it("keeps reference data fresh for REFERENCE_DATA_STALE_TIME_MS (30 minutes)", () => {
		renderHook(() => useRetrieveApplicationData());
		expect(mocks.useFetchQuery.mock.calls[0]?.[0].options).toEqual({
			staleTime: REFERENCE_DATA_STALE_TIME_MS,
		});
		expect(REFERENCE_DATA_STALE_TIME_MS).toBe(30 * 60 * 1000);
	});
});
