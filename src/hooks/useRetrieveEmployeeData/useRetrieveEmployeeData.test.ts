import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useRetrieveEmployeeData } from "./useRetrieveEmployeeData";

const mocks = vi.hoisted(() => ({ useFetchQuery: vi.fn() }));

vi.mock("../../fetch", async (importOriginal) => ({
	...(await importOriginal<typeof import("../../fetch")>()),
	useFetchQuery: mocks.useFetchQuery,
}));

describe("useRetrieveEmployeeData", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mocks.useFetchQuery.mockReturnValue({});
	});

	it("calls the RetrieveEmployeeData endpoint of the API namespace", () => {
		renderHook(() => useRetrieveEmployeeData());
		expect(mocks.useFetchQuery.mock.calls[0]?.[0]).toMatchObject({
			key: "retrieveEmployeeData",
			method: "POST",
			namespace: "acmeApi",
			path: "/api/rpc/RetrieveEmployeeData",
		});
	});

	it("keeps errors local: the session gate shows its own retry", () => {
		renderHook(() => useRetrieveEmployeeData());
		expect(mocks.useFetchQuery.mock.calls[0]?.[0].onError()).toBe(false);
	});
});
