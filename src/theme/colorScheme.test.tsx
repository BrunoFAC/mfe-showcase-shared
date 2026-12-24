import { useMantineColorScheme } from "@mantine/core";
import { act, renderHook } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { AppThemeProvider } from "./appThemeProvider";
import {
	applyStoredColorScheme,
	COLOR_SCHEME_ATTRIBUTE,
	COLOR_SCHEME_STORAGE_KEY,
	resolveColorScheme,
} from "./colorScheme";

const wrapper = ({ children }: PropsWithChildren) => (
	<AppThemeProvider>{children}</AppThemeProvider>
);

describe("color scheme (ADR-018)", () => {
	afterEach(() => {
		localStorage.clear();
		document.documentElement.removeAttribute(COLOR_SCHEME_ATTRIBUTE);
	});

	it("defaults to the system scheme", () => {
		const { result } = renderHook(() => useMantineColorScheme(), { wrapper });
		expect(result.current.colorScheme).toBe("auto");
	});

	it("applies the chosen scheme to the document and keeps it for the next page", () => {
		const { result } = renderHook(() => useMantineColorScheme(), { wrapper });

		act(() => result.current.setColorScheme("dark"));

		expect(document.documentElement.getAttribute(COLOR_SCHEME_ATTRIBUTE)).toBe("dark");
		expect(localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe("dark");
		const nextPage = renderHook(() => useMantineColorScheme(), { wrapper });
		expect(nextPage.result.current.colorScheme).toBe("dark");
	});

	it.each([
		[null, false, "light"],
		[null, true, "dark"],
		["auto", true, "dark"],
		["auto", false, "light"],
		["light", true, "light"],
		["dark", false, "dark"],
		["sepia", true, "dark"],
	])("resolves stored %o with prefers-dark %s to %s", (stored, prefersDark, expected) => {
		expect(resolveColorScheme(stored, prefersDark)).toBe(expected);
	});

	it("paints the stored scheme on <html> before React renders", () => {
		localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, "dark");
		applyStoredColorScheme();
		expect(document.documentElement.getAttribute(COLOR_SCHEME_ATTRIBUTE)).toBe("dark");
		expect(document.documentElement.style.colorScheme).toBe("dark");
	});
});
