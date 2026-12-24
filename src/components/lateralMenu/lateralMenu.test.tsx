import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "../../tests";
import type { LateralMenuConfig } from "../../types";
import { LateralMenu } from "./lateralMenu.block";

const CONFIG: LateralMenuConfig = {
	isMenuStatic: false,
	items: [
		{
			items: [
				{
					icon: () => null,
					identifier: "catalog-products",
					subMenu: {
						blocks: [
							{
								relatedPaths: ["/catalog", "/catalog/product-detail"],
								text: "Product list",
								url: "/catalog",
							},
						],
					},
					text: "Products",
				},
				{ icon: () => null, identifier: "orders-orders", text: "Orders", url: "/orders" },
			],
		},
	],
};

describe("LateralMenu", () => {
	it("marks the entry related to the current path as the current page", () => {
		renderWithProviders(
			<LateralMenu config={CONFIG} onNavigate={vi.fn()} pathname="/catalog/product-detail" />,
		);

		expect(screen.getByRole("navigation", { name: "Menu principal" })).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Product list" })).toHaveAttribute(
			"aria-current",
			"page",
		);
		expect(screen.getByRole("link", { name: "Orders" })).not.toHaveAttribute("aria-current");
	});

	it("navigates with the absolute URL of the clicked entry", async () => {
		const onNavigate = vi.fn();
		renderWithProviders(
			<LateralMenu config={CONFIG} onNavigate={onNavigate} pathname="/catalog" />,
		);

		await userEvent.click(screen.getByRole("link", { name: "Orders" }));

		expect(onNavigate).toHaveBeenCalledWith("/orders");
	});
});
