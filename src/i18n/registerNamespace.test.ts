import { afterEach, describe, expect, it } from "vitest";
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, toAppLanguage } from "./i18n.constants";
import { i18nEn } from "./i18n.en";
import { i18nPt } from "./i18n.pt";
import { i18nInstance } from "./i18nInstance";
import { registerNamespace } from "./registerNamespace";

const TEST_NAMESPACE = "testNamespace";
const KEY = "screens.test.title";

describe("registerNamespace", () => {
	afterEach(async () => {
		await i18nInstance.changeLanguage(DEFAULT_LANGUAGE);
	});

	it("registers flat dot-separated keys for every language", async () => {
		registerNamespace(TEST_NAMESPACE, { en: { [KEY]: "Title" }, pt: { [KEY]: "Título" } });

		expect(i18nInstance.t(KEY, { ns: TEST_NAMESPACE })).toBe("Título");
		await i18nInstance.changeLanguage(SUPPORTED_LANGUAGES.en);
		expect(i18nInstance.t(KEY, { ns: TEST_NAMESPACE })).toBe("Title");
	});
});

describe("shared catalogue", () => {
	it("has the same keys in pt and en", () => {
		expect(Object.keys(i18nEn).sort()).toEqual(Object.keys(i18nPt).sort());
	});
});

describe("toAppLanguage", () => {
	it.each([
		["en", "en"],
		["en-GB", "en"],
		["PT-pt", "pt"],
		["fr", DEFAULT_LANGUAGE],
		["", DEFAULT_LANGUAGE],
		[null, DEFAULT_LANGUAGE],
		[undefined, DEFAULT_LANGUAGE],
	] as const)("maps %s to %s", (input, expected) => {
		expect(toAppLanguage(input)).toBe(expected);
	});
});
