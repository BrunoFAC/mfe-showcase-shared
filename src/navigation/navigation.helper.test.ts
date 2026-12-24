import { afterEach, describe, expect, it, vi } from "vitest";
import { NavigationHelper } from "./navigation.helper";

const IDS = ["first", "second"];
const DESTINATION = "/orders";

describe("NavigationHelper", () => {
	afterEach(() => {
		for (const id of IDS) NavigationHelper.unregisterMiddleware(id);
	});

	it("allows the navigation when no middleware is registered", async () => {
		expect(NavigationHelper.hasMiddleware()).toBe(false);
		await expect(NavigationHelper.runMiddleware(DESTINATION)).resolves.toBe(true);
	});

	it("cancels on the first middleware that returns false and skips the rest", async () => {
		const second = vi.fn(() => true);
		NavigationHelper.registerMiddleware("first", async () => false);
		NavigationHelper.registerMiddleware("second", second);

		await expect(NavigationHelper.runMiddleware(DESTINATION)).resolves.toBe(false);
		expect(second).not.toHaveBeenCalled();
	});

	it("passes the destination and allows when every middleware agrees", async () => {
		const first = vi.fn(() => true);
		NavigationHelper.registerMiddleware("first", first);

		await expect(NavigationHelper.runMiddleware(DESTINATION)).resolves.toBe(true);
		expect(first).toHaveBeenCalledWith(DESTINATION);
	});

	it("stops running a middleware once it is unregistered", async () => {
		NavigationHelper.registerMiddleware("first", () => false);
		NavigationHelper.unregisterMiddleware("first");

		await expect(NavigationHelper.runMiddleware(DESTINATION)).resolves.toBe(true);
	});
});
