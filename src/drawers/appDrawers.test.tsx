import { act, renderHook, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { useDrawer } from "../hooks";
import { initialDrawerState, useDrawerStore } from "../store";
import { renderWithProviders } from "../tests";
import { AppDrawers } from "./appDrawers";

describe("useDrawer + AppDrawers", () => {
	afterEach(() => {
		useDrawerStore.setState(initialDrawerState);
	});

	it("opens a drawer with content and footer, traps the focus and restores it on close", async () => {
		renderWithProviders(
			<>
				<button type="button">open</button>
				<AppDrawers />
			</>,
		);
		const trigger = screen.getByRole("button", { name: "open" });
		trigger.focus();
		const { result } = renderHook(() => useDrawer());

		act(() =>
			result.current.open({
				renderContent: () => <p>Order history</p>,
				renderFooter: () => <button type="button">Done</button>,
				title: "History",
			}),
		);

		const drawer = await screen.findByRole("dialog", { name: "History" });
		expect(screen.getByText("Order history")).toBeInTheDocument();
		await waitFor(() => expect(drawer).toContainElement(document.activeElement as HTMLElement));

		await userEvent.keyboard("{Escape}");

		expect(useDrawerStore.getState().drawer).toBeNull();
		await waitFor(() => expect(trigger).toHaveFocus());
	});
});
