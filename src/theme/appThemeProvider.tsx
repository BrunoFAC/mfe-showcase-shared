// Inter is bundled with the app (no external font requests, CSP font-src 'self').
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";
import {
	type CSSVariablesResolver,
	MantineProvider,
	type MantineProviderProps,
	type MantineTheme,
} from "@mantine/core";
import type { PropsWithChildren } from "react";
import { colorSchemeManager, DEFAULT_COLOR_SCHEME } from "./colorScheme";
import { appTheme } from "./theme";
import { THEME_VARIABLES } from "./themeVariables";

export type AppThemeProviderProps = PropsWithChildren<{ env?: MantineProviderProps["env"] }>;

/** Light: secondary text and placeholders use gray 7 on white (8.2:1, §23). */
const LIGHT_SECONDARY_SHADE = 7;
/** Light: text of light/subtle variants uses shade 9 on their pale tint. */
const LIGHT_TINTED_TEXT_SHADE = 9;
/**
 * Dark: text of light/subtle variants uses shade 2. Shade 3 measured 4.15:1 for a light button on a
 * striped table row (tint over dark 6); shade 2 gives 5.8:1 there (ADR-018).
 */
const DARK_TINTED_TEXT_SHADE = 2;
/**
 * Dark: secondary text and placeholders, between the dark palette's shades 1 and 2: 6.1:1 on the page
 * (dark 7) and 5.4:1 on cards, inputs and dropdowns (dark 6), where Mantine's dark 2 gives 4.0:1.
 */
const DARK_SECONDARY_TEXT = "#a3a3a3";
/**
 * Light: unchecked radio outline. Mantine's gray 4 measured 1.49:1 against the white card; gray 6
 * reaches 3:1 (WCAG 1.4.11, ADR-018).
 */
const LIGHT_RADIO_BORDER_SHADE = 6;
/**
 * Dark: unchecked radio outline. Mantine's dark 4 measured 1.35:1 against the card (dark 6); dark 2
 * reaches 3.5:1 there and 4.0:1 on the page (WCAG 1.4.11, ADR-018).
 */
const DARK_RADIO_BORDER_SHADE = 2;
/** Dark: card surface, used as the fill of timeline bullets instead of Mantine's white. */
const DARK_CARD_SHADE = 6;
const PRIMARY_FILLED = "var(--mantine-primary-color-filled)";

/** `--mantine-color-<color>-light-color` of every theme color at one shade. */
const tintedTextVariables = (theme: MantineTheme, shade: number) =>
	Object.fromEntries(
		Object.entries(theme.colors).flatMap(([name, shades]) => {
			const color = shades[shade];
			return color ? [[`--mantine-color-${name}-light-color`, color]] : [];
		}),
	);

/** Scheme-aware text colors that meet WCAG AA in both schemes (§23, ADR-018). */
const resolveCssVariables: CSSVariablesResolver = (theme) => {
	const lightSecondary = theme.colors.gray[LIGHT_SECONDARY_SHADE] ?? theme.black;
	return {
		dark: {
			"--mantine-color-dimmed": DARK_SECONDARY_TEXT,
			"--mantine-color-placeholder": DARK_SECONDARY_TEXT,
			[THEME_VARIABLES.radioBorder]: theme.colors.dark[DARK_RADIO_BORDER_SHADE] ?? theme.white,
			[THEME_VARIABLES.timelineBullet]: theme.colors.dark[DARK_CARD_SHADE] ?? theme.black,
			[THEME_VARIABLES.timelineCurrentBullet]: PRIMARY_FILLED,
			...tintedTextVariables(theme, DARK_TINTED_TEXT_SHADE),
		},
		light: {
			"--mantine-color-dimmed": lightSecondary,
			"--mantine-color-placeholder": lightSecondary,
			[THEME_VARIABLES.radioBorder]: theme.colors.gray[LIGHT_RADIO_BORDER_SHADE] ?? theme.black,
			[THEME_VARIABLES.timelineBullet]: theme.white,
			[THEME_VARIABLES.timelineCurrentBullet]: theme.white,
			...tintedTextVariables(theme, LIGHT_TINTED_TEXT_SHADE),
		},
		variables: {},
	};
};

/**
 * Mantine provider with the app theme, design-system styles and the light/dark/system scheme (stored
 * in localStorage): the only Mantine root of the page, so host and remotes switch together.
 */
export function AppThemeProvider({ children, env }: AppThemeProviderProps) {
	return (
		<MantineProvider
			colorSchemeManager={colorSchemeManager}
			cssVariablesResolver={resolveCssVariables}
			defaultColorScheme={DEFAULT_COLOR_SCHEME}
			env={env}
			theme={appTheme}
		>
			{children}
		</MantineProvider>
	);
}
