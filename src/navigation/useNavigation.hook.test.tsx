import { act, renderHook, waitFor } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { MemoryRouter, useLocation } from "react-router";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { initialRemoteState, useRemoteStore } from "../store/remote.store";
import { NavigationHelper } from "./navigation.helper";
import { resolvePath, shouldBreakNavigation, useNavigation } from "./useNavigation.hook";

const BOTH_LOADED = { catalog: true, orders: true };
const MIDDLEWARE_ID = "test-middleware";

describe("resolvePath", () => {
	it.each([
		["/orders/order-create?productId=1", "/catalog", "/orders/order-create?productId=1"],
		["product-detail?productId=42", "/catalog", "/catalog/product-detail?productId=42"],
		["product-edit", "/catalog/product-detail", "/catalog/product-edit"],
		["", "/orders/order-detail", "/orders"],
		["order-detail", "/orders", "/orders/order-detail"],
		["product-detail", "/catalogue/x", "/screen-error"],
		["product-detail", "/select-role", "/screen-error"],
	])("resolves %s from %s to %s", (input, pathname, expected) => {
		expect(resolvePath(input, pathname)).toBe(expected);
	});
});

describe("shouldBreakNavigation", () => {
	it.each([
		["/orders", { catalog: true, orders: false }, true],
		["/orders/order-detail?orderId=3", { catalog: true, orders: false }, true],
		["/orders?productId=3", { catalog: true, orders: false }, true],
		["/catalog/product-detail", { catalog: true, orders: false }, false],
		["/orders", BOTH_LOADED, false],
		["/orders-archive", { catalog: true, orders: false }, false],
		["/select-role", { catalog: false, orders: false }, false],
	])("%s with %o → %s", (destination, loaded, expected) => {
		expect(shouldBreakNavigation(destination, loaded)).toBe(expected);
	});
});

const createWrapper =
	(initialPath: string) =>
	({ children }: PropsWithChildren) => (
		<MemoryRouter initialEntries={[initialPath]}>{children}</MemoryRouter>
	);

const renderNavigation = (initialPath: string) =>
	renderHook(() => ({ location: useLocation(), navigation: useNavigation() }), {
		wrapper: createWrapper(initialPath),
	});

describe("useNavigation", () => {
	beforeEach(() => {
		useRemoteStore.setState({ loaded: BOTH_LOADED });
	});

	afterEach(() => {
		useRemoteStore.setState(initialRemoteState);
		NavigationHelper.unregisterMiddleware(MIDDLEWARE_ID);
	});

	it("navigates in-remote with a relative segment", async () => {
		const { result } = renderNavigation("/catalog");
		await act(() => result.current.navigation.navigate("product-detail?productId=42"));
		await waitFor(() => expect(result.current.location.pathname).toBe("/catalog/product-detail"));
		expect(result.current.location.search).toBe("?productId=42");
	});

	it("navigates across remotes with an absolute path", async () => {
		const { result } = renderNavigation("/catalog/product-detail");
		await act(() => result.current.navigation.navigate("/orders/order-create?productId=42"));
		await waitFor(() => expect(result.current.location.pathname).toBe("/orders/order-create"));
	});

	it("redirects to the screen error when the destination remote did not load", async () => {
		useRemoteStore.setState({ loaded: { catalog: true, orders: false } });
		const { result } = renderNavigation("/catalog");
		await act(() => result.current.navigation.navigate("/orders"));
		await waitFor(() => expect(result.current.location.pathname).toBe("/screen-error"));
	});

	it("stays put when a middleware cancels the navigation", async () => {
		NavigationHelper.registerMiddleware(MIDDLEWARE_ID, () => false);
		const { result } = renderNavigation("/catalog");
		await act(() => result.current.navigation.navigate("product-create"));
		expect(result.current.location.pathname).toBe("/catalog");
	});
});
