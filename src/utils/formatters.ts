import { EMPTY_VALUE_PLACEHOLDER } from "../constants";
import { type AppLanguage, i18nInstance, toAppLanguage } from "../i18n";

const LOCALE_BY_LANGUAGE: Record<AppLanguage, string> = { en: "en-GB", pt: "pt-PT" };
const CURRENCY = "EUR";

const currentLocale = () => LOCALE_BY_LANGUAGE[toAppLanguage(i18nInstance.language)];

const isMissing = (value?: number | null): value is null | undefined =>
	value === null || value === undefined || Number.isNaN(value);

/** Formats an amount in euros for the current language. */
export const formatCurrency = (value?: number | null) =>
	isMissing(value)
		? EMPTY_VALUE_PLACEHOLDER
		: new Intl.NumberFormat(currentLocale(), { currency: CURRENCY, style: "currency" }).format(
				value,
			);

/** Formats a number for the current language. */
export const formatNumber = (value?: number | null) =>
	isMissing(value) ? EMPTY_VALUE_PLACEHOLDER : new Intl.NumberFormat(currentLocale()).format(value);

/** Formats an ISO date (or date-time) for the current language. */
export const formatDate = (value?: string | null) => {
	if (!value) return EMPTY_VALUE_PLACEHOLDER;
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return EMPTY_VALUE_PLACEHOLDER;
	return new Intl.DateTimeFormat(currentLocale(), { dateStyle: "medium" }).format(date);
};
