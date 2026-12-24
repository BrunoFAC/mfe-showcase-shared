import i18next, { type i18n } from "i18next";
import { initReactI18next } from "react-i18next";
import { DEFAULT_LANGUAGE, SHARED_NAMESPACE, SUPPORTED_LANGUAGES } from "./i18n.constants";
import { i18nEn } from "./i18n.en";
import { i18nPt } from "./i18n.pt";

/** The single i18next instance of the page, shared as a federation singleton through shared/i18n. */
export const i18nInstance: i18n = i18next.createInstance();

void i18nInstance.use(initReactI18next).init({
	defaultNS: SHARED_NAMESPACE,
	fallbackLng: DEFAULT_LANGUAGE,
	initAsync: false,
	interpolation: { escapeValue: false }, // React already escapes rendered values
	keySeparator: false, // keys are flat, dot-separated strings (§22)
	lng: DEFAULT_LANGUAGE,
	ns: [SHARED_NAMESPACE],
	resources: {
		[SUPPORTED_LANGUAGES.en]: { [SHARED_NAMESPACE]: i18nEn },
		[SUPPORTED_LANGUAGES.pt]: { [SHARED_NAMESPACE]: i18nPt },
	},
	supportedLngs: Object.values(SUPPORTED_LANGUAGES),
});
