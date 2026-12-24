import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { renderWithProviders } from "../../tests";
import { COLOR_SCHEME_ATTRIBUTE, COLOR_SCHEME_STORAGE_KEY } from "../../theme/colorScheme";
import { AppColorSchemeMenu } from "./appColorSchemeMenu";

describe("AppColorSchemeMenu", () => {
	afterEach(() => {
		localStorage.clear();
		document.documentElement.removeAttribute(COLOR_SCHEME_ATTRIBUTE);
	});

	it("offers Light, Dark and System with System selected by default", async () => {
		renderWithProviders(<AppColorSchemeMenu />);

		await userEvent.click(screen.getByRole("button", { name: "Tema" }));

		expect(screen.getAllByRole("menuitem").map((item) => item.textContent)).toEqual([
			"Claro",
			"Escuro",
			"Sistema",
		]);
		expect(screen.getByRole("menuitem", { name: "Sistema" })).toHaveAttribute(
			"aria-current",
			"true",
		);
	});

	it("switches to the chosen scheme and remembers it", async () => {
		renderWithProviders(<AppColorSchemeMenu />);

		await userEvent.click(screen.getByRole("button", { name: "Tema" }));
		await userEvent.click(screen.getByRole("menuitem", { name: "Escuro" }));

		expect(document.documentElement.getAttribute(COLOR_SCHEME_ATTRIBUTE)).toBe("dark");
		expect(localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe("dark");
		await userEvent.click(screen.getByRole("button", { name: "Tema" }));
		expect(screen.getByRole("menuitem", { name: "Escuro" })).toHaveAttribute(
			"aria-current",
			"true",
		);
	});
});
