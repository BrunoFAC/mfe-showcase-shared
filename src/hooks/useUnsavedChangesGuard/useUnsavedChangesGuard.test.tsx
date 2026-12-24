import { act, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { AppModals } from "../../modals";
import { NavigationHelper } from "../../navigation";
import { renderWithProviders, TestProviders } from "../../tests";
import { useUnsavedChangesGuard } from "./useUnsavedChangesGuard";

const DESTINATION = "/catalog";

describe("useUnsavedChangesGuard", () => {
	it("does nothing while the form is clean", async () => {
		renderHook(() => useUnsavedChangesGuard(false), { wrapper: TestProviders });
		expect(NavigationHelper.hasMiddleware()).toBe(false);
		await expect(NavigationHelper.runMiddleware(DESTINATION)).resolves.toBe(true);
	});

	it.each([
		["Sair sem guardar", true],
		["Continuar a editar", false],
	])("asks before leaving a dirty form (%s → %s)", async (choice, expected) => {
		renderWithProviders(<AppModals />);
		renderHook(() => useUnsavedChangesGuard(true), { wrapper: TestProviders });

		let pending: Promise<boolean> | undefined;
		act(() => {
			pending = NavigationHelper.runMiddleware(DESTINATION);
		});

		expect(
			await screen.findByRole("dialog", { name: "Alterações por guardar" }),
		).toBeInTheDocument();
		await userEvent.click(screen.getByRole("button", { name: choice }));
		await expect(pending).resolves.toBe(expected);
	});

	it("lets the form's own save navigate without asking, then guards again", async () => {
		const { result, unmount } = renderHook(() => useUnsavedChangesGuard(true), {
			wrapper: TestProviders,
		});

		let duringSave: boolean | undefined;
		await act(() =>
			result.current.runWithoutGuard(async () => {
				duringSave = await NavigationHelper.runMiddleware(DESTINATION);
			}),
		);

		expect(duringSave).toBe(true);
		expect(NavigationHelper.hasMiddleware()).toBe(true);
		unmount();
		expect(NavigationHelper.hasMiddleware()).toBe(false);
	});
});
