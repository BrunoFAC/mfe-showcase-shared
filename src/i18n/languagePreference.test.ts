import { afterEach, describe, expect, it } from "vitest";
import {
	LANGUAGE_STORAGE_KEY,
	persistLanguage,
	resolveInitialLanguage,
} from "./languagePreference";

describe("resolveInitialLanguage", () => {
	it.each([
		["?language=en", "pt", "en"],
		["?language=pt", "en", "pt"],
		["?language=fr", "en", "en"],
		["", "en", "en"],
		["", "fr", "pt"],
		["", null, "pt"],
		["?other=1", null, "pt"],
	])("search %s with stored %s → %s", (search, stored, expected) => {
		expect(resolveInitialLanguage(search, stored)).toBe(expected);
	});
});

describe("persistLanguage", () => {
	afterEach(() => {
		localStorage.clear();
	});

	it("stores the preference that the next page load reads", () => {
		persistLanguage("en");
		expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("en");
		expect(resolveInitialLanguage("")).toBe("en");
	});
});
