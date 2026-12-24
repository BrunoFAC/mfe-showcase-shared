import { act, renderHook, waitFor } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FETCH_TEST_NAMESPACE, FetchTestProvider } from "./fetchTestProvider";
import { useFetchMutation } from "./useFetchMutation";

const globalOnError = vi.fn();
const fetchMock = vi.fn<typeof fetch>();

const wrapper = ({ children }: PropsWithChildren) => (
	<FetchTestProvider handlers={{ onError: globalOnError }}>{children}</FetchTestProvider>
);

const renderMutation = (onError: () => boolean) =>
	renderHook(
		() =>
			useFetchMutation<{ name: string }, { data: { id: number } }>({
				key: "testMutation",
				method: "POST",
				namespace: FETCH_TEST_NAMESPACE,
				onError,
				path: "/api/rpc/TestMutation",
			}),
		{ wrapper },
	);

describe("useFetchMutation", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.stubGlobal("fetch", fetchMock);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("posts the input inside the envelope and returns the body", async () => {
		fetchMock.mockResolvedValue(new Response(JSON.stringify({ data: { id: 9 } }), { status: 200 }));
		const { result } = renderMutation(() => true);

		let response: unknown;
		await act(async () => {
			response = await result.current.mutateAsync({ name: "Lamp" });
		});

		expect(response).toEqual({ data: { id: 9 } });
		expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
			data: { name: "Lamp" },
		});
	});

	it.each([
		[true, 1],
		[false, 0],
	])("calls the global handler only when the hook returns true (%s)", async (propagates, calls) => {
		fetchMock.mockResolvedValue(new Response("{}", { status: 400 }));
		const { result } = renderMutation(() => propagates);

		act(() => {
			result.current.mutate({ name: "Lamp" });
		});

		await waitFor(() => expect(result.current.isError).toBe(true));
		expect(globalOnError).toHaveBeenCalledTimes(calls);
	});
});
