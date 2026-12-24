export const SUPPORTED_LANGUAGES = {
	en: "en",
	pt: "pt",
} as const;

export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[keyof typeof SUPPORTED_LANGUAGES];

export const DEFAULT_LANGUAGE: AppLanguage = SUPPORTED_LANGUAGES.pt;

/** i18next namespace of the shared remote. */
export const SHARED_NAMESPACE = "shared";

/** Translations of one namespace: one flat dictionary per supported language. */
export type NamespaceResources = Record<AppLanguage, Readonly<Record<string, string>>>;

const LANGUAGE_REGION_SEPARATOR = "-";
const LANGUAGE_VALUES: readonly string[] = Object.values(SUPPORTED_LANGUAGES);

export const isAppLanguage = (value: unknown): value is AppLanguage =>
	typeof value === "string" && LANGUAGE_VALUES.includes(value);

/** Narrows any language tag ("en-GB", null) to a supported language, falling back to the default. */
export const toAppLanguage = (value?: string | null): AppLanguage => {
	const base = value?.split(LANGUAGE_REGION_SEPARATOR)[0]?.toLowerCase();
	return isAppLanguage(base) ? base : DEFAULT_LANGUAGE;
};
