import { act, renderHook, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { useModal } from "../hooks";
import { renderWithProviders } from "../tests";
import { AppModals } from "./appModals";

describe("modal focus management (S4)", () => {
	it("moves the focus into the dialog, keeps it there and restores it on close", async () => {
		renderWithProviders(
			<>
				<button type="button">trigger</button>
				<AppModals />
			</>,
		);
		const trigger = screen.getByRole("button", { name: "trigger" });
		trigger.focus();
		const { result } = renderHook(() => useModal());

		let pending: Promise<boolean> | undefined;
		act(() => {
			pending = result.current.confirm({ message: "Leave?", title: "Unsaved changes" });
		});

		const dialog = await screen.findByRole("dialog", { name: "Unsaved changes" });
		await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
		await userEvent.tab();
		await userEvent.tab();
		await userEvent.tab();
		expect(dialog).toContainElement(document.activeElement as HTMLElement);

		await userEvent.keyboard("{Escape}");

		await expect(pending).resolves.toBe(false);
		await waitFor(() => expect(trigger).toHaveFocus());
	});

	it("shows an error dialog that resolves when closed", async () => {
		renderWithProviders(<AppModals />);
		const { result } = renderHook(() => useModal());

		let pending: Promise<void> | undefined;
		act(() => {
			pending = result.current.error({ message: "The order could not be saved.", title: "Error" });
		});

		expect(await screen.findByText("The order could not be saved.")).toBeInTheDocument();
		await userEvent.click(screen.getByRole("button", { name: "Fechar" }));

		await expect(pending).resolves.toBeUndefined();
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});
});
