import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "../../tests";
import { AppRadioGroup } from "./appRadioGroup";

const OPTIONS = [
	{ label: "Operador", value: "operator" },
	{ label: "Leitor", value: "viewer" },
];

describe("AppRadioGroup outline (ADR-018)", () => {
	it("points every radio's light and dark outline at the scheme-aware radio border", () => {
		renderWithProviders(
			<AppRadioGroup label="Perfil" onChange={vi.fn()} options={OPTIONS} value="operator" />,
		);

		for (const radio of screen.getAllByRole("radio")) {
			const style = radio.getAttribute("style") ?? "";
			expect(style).toContain("--mantine-color-gray-4: var(--app-radio-border)");
			expect(style).toContain("--mantine-color-dark-4: var(--app-radio-border)");
		}
	});
});
