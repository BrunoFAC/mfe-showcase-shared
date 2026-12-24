import { describe, expect, it } from "vitest";
import { ModuleBoundary } from "../navigation";
import { buildStandaloneRoutes } from "./standalone.router";

const Screen = () => null;

describe("buildStandaloneRoutes", () => {
	it("mounts the remote segments under the boundary and sends everything else to the boundary", () => {
		const [layout] = buildStandaloneRoutes(ModuleBoundary.catalog, {
			detail: { Component: Screen, path: "product-detail" },
			home: { Component: Screen, path: "" },
		});

		expect(layout?.children?.map((route) => route.path)).toEqual([
			"/catalog/product-detail",
			"/catalog",
			"/",
			"*",
		]);
	});
});
