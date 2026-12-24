import { type AppLanguage, DEFAULT_LANGUAGE, isAppLanguage } from "./i18n.constants";

/** Query parameter that forces the language (?language=en). */
export const LANGUAGE_QUERY_PARAM = "language";

// DECISION: the language preference (not sensitive, §29) is kept in localStorage under this key.
export const LANGUAGE_STORAGE_KEY = "acme.language";

const readStoredLanguage = (): string | null => {
	try {
		return localStorage.getItem(LANGUAGE_STORAGE_KEY);
	} catch {
		return null;
	}
};

/** Language of a new page: ?language= first, then the stored preference, then the default (§19). */
export const resolveInitialLanguage = (
	search: string = window.location.search,
	stored: string | null = readStoredLanguage(),
): AppLanguage => {
	const fromQuery = new URLSearchParams(search).get(LANGUAGE_QUERY_PARAM);
	if (isAppLanguage(fromQuery)) return fromQuery;
	if (isAppLanguage(stored)) return stored;
	return DEFAULT_LANGUAGE;
};

/** Remembers the chosen language; storage failures (private mode) keep the in-memory value. */
export const persistLanguage = (language: AppLanguage) => {
	try {
		localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
	} catch {
		return;
	}
};
