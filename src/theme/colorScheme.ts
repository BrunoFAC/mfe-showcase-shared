import { localStorageColorSchemeManager, type MantineColorScheme } from "@mantine/core";

/** localStorage key of the color scheme choice (host/public/colorScheme.js reads the same key). */
// DECISION: the color scheme (not sensitive, §29) is kept in localStorage, like the language.
export const COLOR_SCHEME_STORAGE_KEY = "acme.colorScheme";

/** The three choices of the theme menu (ADR-018). */
export const COLOR_SCHEMES = {
	auto: "auto",
	dark: "dark",
	light: "light",
} as const satisfies Record<MantineColorScheme, MantineColorScheme>;

/** A first visit follows the operating system. */
export const DEFAULT_COLOR_SCHEME: MantineColorScheme = COLOR_SCHEMES.auto;

/** Attribute Mantine reads on <html> to pick the light or dark CSS variables. */
export const COLOR_SCHEME_ATTRIBUTE = "data-mantine-color-scheme";

const PREFERS_DARK_QUERY = "(prefers-color-scheme: dark)";
const STORED_VALUES: readonly string[] = Object.values(COLOR_SCHEMES);

type ResolvedColorScheme = typeof COLOR_SCHEMES.light | typeof COLOR_SCHEMES.dark;

/** Persists the choice under COLOR_SCHEME_STORAGE_KEY; shared by every app of the page. */
export const colorSchemeManager = localStorageColorSchemeManager({ key: COLOR_SCHEME_STORAGE_KEY });

const isColorScheme = (value: string | null): value is MantineColorScheme =>
	value !== null && STORED_VALUES.includes(value);

/** The scheme to paint: the stored light/dark choice, else the system preference. */
export const resolveColorScheme = (
	stored: string | null,
	prefersDark: boolean,
): ResolvedColorScheme => {
	const choice = isColorScheme(stored) ? stored : DEFAULT_COLOR_SCHEME;
	if (choice === COLOR_SCHEMES.dark || choice === COLOR_SCHEMES.light) return choice;
	return prefersDark ? COLOR_SCHEMES.dark : COLOR_SCHEMES.light;
};

const readStoredColorScheme = (): string | null => {
	try {
		return localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
	} catch {
		return null;
	}
};

/**
 * Applies the stored scheme to <html> before React renders (standalone remotes; the host does the
 * same from public/colorScheme.js), so the page never flashes the other scheme.
 */
export const applyStoredColorScheme = () => {
	const scheme = resolveColorScheme(
		readStoredColorScheme(),
		window.matchMedia(PREFERS_DARK_QUERY).matches,
	);
	document.documentElement.setAttribute(COLOR_SCHEME_ATTRIBUTE, scheme);
	document.documentElement.style.colorScheme = scheme;
};
