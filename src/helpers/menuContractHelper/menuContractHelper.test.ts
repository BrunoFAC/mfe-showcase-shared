import { describe, expect, it } from "vitest";
import type { FederatedMenuBuilder } from "../../types";
import { getMenuContractViolations, MENU_CONTRACT_CONTEXTS } from "./menuContractHelper";

const OPTIONS = { boundary: "/catalog", remote: "catalog" };

const menuWith = (
	identifier: string,
	url: string,
	relatedPaths: string[] = [],
): FederatedMenuBuilder => ({
	build: () => ({
		isMenuStatic: false,
		items: [
			{
				items: [
					{
						icon: () => null,
						identifier,
						subMenu: { blocks: [{ relatedPaths, text: "List", url }] },
						text: "Products",
					},
				],
			},
		],
	}),
	id: identifier,
	match: () => true,
});

describe("getMenuContractViolations", () => {
	it("covers every role in every language", () => {
		expect(MENU_CONTRACT_CONTEXTS).toHaveLength(6);
	});

	it("accepts a menu that follows the contract", () => {
		expect(
			getMenuContractViolations(
				[menuWith("catalog-products", "/catalog", ["/catalog/product-detail"])],
				OPTIONS,
			),
		).toEqual([]);
	});

	it("reports duplicates, missing prefixes and URLs outside the boundary", () => {
		expect(
			getMenuContractViolations(
				[menuWith("products", "/orders", ["/catalogue"]), menuWith("products", "/catalog")],
				OPTIONS,
			),
		).toEqual([
			'duplicate identifier "products"',
			'identifier "products" is not prefixed with "catalog-"',
			'url "/orders" is outside "/catalog"',
			'url "/catalogue" is outside "/catalog"',
		]);
	});
});
