import { act, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { useModal } from "../hooks";
import { renderWithProviders } from "../tests";
import { AppModals } from "./appModals";

const OPTIONS = {
	confirmLabel: "Delete",
	isDanger: true,
	message: "Delete it?",
	title: "Delete product",
};

describe("useModal + AppModals", () => {
	it.each([
		["Delete", true],
		["Cancelar", false],
	])("resolves the confirmation when the user clicks %s", async (buttonName, expected) => {
		renderWithProviders(<AppModals />);
		const { result } = renderHook(() => useModal());

		let pending: Promise<boolean> | undefined;
		act(() => {
			pending = result.current.confirm(OPTIONS);
		});

		expect(await screen.findByRole("dialog", { name: "Delete product" })).toBeInTheDocument();
		await userEvent.click(screen.getByRole("button", { name: buttonName }));

		await expect(pending).resolves.toBe(expected);
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});
});
