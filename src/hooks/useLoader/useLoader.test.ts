import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { initialLoaderState, useLoaderStore } from "../../store";
import { useLoader } from "./useLoader";

const LOADER_ID = "test-loader";

describe("useLoader", () => {
	beforeEach(() => {
		useLoaderStore.setState(initialLoaderState);
	});

	it("stays open until every open call is closed", () => {
		const { result } = renderHook(() => useLoader(LOADER_ID));

		act(() => {
			result.current.open();
			result.current.open();
		});
		expect(result.current.isOpen).toBe(true);

		act(() => result.current.close());
		expect(result.current.isOpen).toBe(true);

		act(() => result.current.close());
		expect(result.current.isOpen).toBe(false);
	});

	it("never goes below zero on an unbalanced close", () => {
		const { result } = renderHook(() => useLoader(LOADER_ID));

		act(() => result.current.close());
		act(() => result.current.open());
		expect(result.current.isOpen).toBe(true);
	});
});
