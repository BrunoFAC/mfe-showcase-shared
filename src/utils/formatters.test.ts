import { afterEach, describe, expect, it } from "vitest";
import { EMPTY_VALUE_PLACEHOLDER } from "../constants";
import { DEFAULT_LANGUAGE, i18nInstance, SUPPORTED_LANGUAGES } from "../i18n";
import { formatCurrency, formatDate, formatNumber } from "./formatters";

describe("formatters", () => {
	afterEach(async () => {
		await i18nInstance.changeLanguage(DEFAULT_LANGUAGE);
	});

	it.each([null, undefined, Number.NaN])("renders the placeholder for %s", (value) => {
		expect(formatCurrency(value)).toBe(EMPTY_VALUE_PLACEHOLDER);
		expect(formatNumber(value)).toBe(EMPTY_VALUE_PLACEHOLDER);
	});

	it.each([null, undefined, "", "not-a-date"])(
		"renders the placeholder for the date %s",
		(value) => {
			expect(formatDate(value)).toBe(EMPTY_VALUE_PLACEHOLDER);
		},
	);

	it("formats with the Portuguese locale by default", () => {
		expect(formatCurrency(12.5)).toMatch(/^12,50\s€$/);
		expect(formatNumber(1234.5)).toMatch(/^1\s?234,5$/);
	});

	it("follows the active language", async () => {
		await i18nInstance.changeLanguage(SUPPORTED_LANGUAGES.en);
		expect(formatCurrency(12.5)).toBe("€12.50");
		expect(formatNumber(1234.5)).toBe("1,234.5");
		expect(formatDate("2026-01-15")).toBe("15 Jan 2026");
	});

	it("formats zero instead of treating it as missing", () => {
		expect(formatCurrency(0)).toMatch(/^0,00\s€$/);
	});
});
