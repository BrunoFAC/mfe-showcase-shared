import { act } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { GLOBAL_LOADER_ID, initialLoaderState, useLoaderStore } from "../../store";
import { renderWithProviders } from "../../tests";
import { GlobalLoader } from "./globalLoader";

const OVERLAY_SELECTOR = ".mantine-LoadingOverlay-root";

describe("GlobalLoader (S5)", () => {
	afterEach(() => {
		useLoaderStore.setState(initialLoaderState);
	});

	it("shows the overlay only while a showLoading request is pending", () => {
		renderWithProviders(<GlobalLoader />);
		expect(document.querySelector(OVERLAY_SELECTOR)).toBeNull();

		act(() => useLoaderStore.getState().open(GLOBAL_LOADER_ID));
		expect(document.querySelector(OVERLAY_SELECTOR)).not.toBeNull();

		act(() => useLoaderStore.getState().close(GLOBAL_LOADER_ID));
		expect(document.querySelector(OVERLAY_SELECTOR)).toBeNull();
	});
});
