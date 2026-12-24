import { describe, expect, it } from "vitest";
import { joinPaths } from "./navigation.routes";

describe("joinPaths", () => {
	it.each([
		["/catalog", "", "/catalog"],
		["/catalog", "product-detail", "/catalog/product-detail"],
		["/catalog/", "product-detail", "/catalog/product-detail"],
		["/catalog", "/product-detail", "/catalog/product-detail"],
		["/catalog/", "/product-detail", "/catalog/product-detail"],
	])("joins %s and %s into %s", (base, sub, expected) => {
		expect(joinPaths(base, sub)).toBe(expected);
	});
});
