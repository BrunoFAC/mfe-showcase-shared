import { describe, expect, it } from "vitest";
import type { LateralMenuItem } from "../../types";
import { isEntryActive, isItemActive } from "./lateralMenu.utils";

const ITEM: LateralMenuItem = {
	icon: () => null,
	identifier: "catalog-products",
	subMenu: {
		blocks: [
			{
				relatedPaths: ["/catalog", "/catalog/product-detail"],
				text: "List",
				url: "/catalog",
			},
		],
	},
	text: "Products",
};

describe("isEntryActive", () => {
	it.each([
		["/catalog", "/catalog", [], true],
		["/catalog/product-detail", "/catalog", ["/catalog/product-detail"], true],
		["/catalog/product-edit", "/catalog", ["/catalog/product-detail"], false],
		["/orders", undefined, [], false],
	] as const)("%s vs url %s → %s", (pathname, url, related, expected) => {
		expect(isEntryActive(pathname, url, related)).toBe(expected);
	});
});

describe("isItemActive", () => {
	it.each([
		["/catalog/product-detail", true],
		["/orders", false],
	])("%s → %s", (pathname, expected) => {
		expect(isItemActive(ITEM, pathname)).toBe(expected);
	});
});
