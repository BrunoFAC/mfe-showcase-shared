import { renderHook, waitFor } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FetchError } from "./fetchError";
import { FETCH_TEST_NAMESPACE, FetchTestProvider } from "./fetchTestProvider";
import { useFetchQuery } from "./useFetchQuery";

const globalOnError = vi.fn();
const fetchMock = vi.fn<typeof fetch>();

const wrapper = ({ children }: PropsWithChildren) => (
	<FetchTestProvider handlers={{ onError: globalOnError }}>{children}</FetchTestProvider>
);

const renderQuery = (onError: (error: FetchError) => boolean, enabled = true) =>
	renderHook(
		() =>
			useFetchQuery<{ id: number }, { data: string }>({
				data: { id: 3 },
				key: "testQuery",
				method: "POST",
				namespace: FETCH_TEST_NAMESPACE,
				onError,
				options: { enabled },
				path: "/api/rpc/TestQuery",
			}),
		{ wrapper },
	);

describe("useFetchQuery", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.stubGlobal("fetch", fetchMock);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("resolves the response body", async () => {
		fetchMock.mockResolvedValue(new Response(JSON.stringify({ data: "ok" }), { status: 200 }));
		const { result } = renderQuery(() => true);

		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		expect(result.current.data).toEqual({ data: "ok" });
	});

	it("sends nothing while disabled", () => {
		renderQuery(() => true, false);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it("propagates the error to the global handler when the hook returns true", async () => {
		fetchMock.mockResolvedValue(new Response("{}", { status: 500 }));
		const onError = vi.fn(() => true);
		const { result } = renderQuery(onError);

		await waitFor(() => expect(result.current.isError).toBe(true));
		expect(result.current.error).toBeInstanceOf(FetchError);
		expect(onError).toHaveBeenCalledTimes(1);
		expect(globalOnError).toHaveBeenCalledWith(result.current.error);
	});

	it("keeps the error local when the hook returns false", async () => {
		fetchMock.mockResolvedValue(new Response("{}", { status: 500 }));
		const { result } = renderQuery(() => false);

		await waitFor(() => expect(result.current.isError).toBe(true));
		expect(globalOnError).not.toHaveBeenCalled();
	});
});
