import { createTheme } from "@mantine/core";

const FONT_STACK = "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
/**
 * Filled backgrounds: shade 8 in light; shade 7 in dark, which keeps white text at 5.0:1 and the
 * button at 3.5:1 against the dark page (WCAG 1.4.3 and 1.4.11, ADR-018).
 */
const PRIMARY_SHADE = { dark: 7, light: 8 } as const;

/**
 * Mantine theme of the platform: colors, radius, fonts. Components use its tokens, not raw values.
 * Scheme-dependent text colors (dimmed, placeholder, tinted variants) live in AppThemeProvider's
 * CSS variables resolver.
 */
export const appTheme = createTheme({
	autoContrast: true,
	cursorType: "pointer",
	defaultRadius: "md",
	fontFamily: FONT_STACK,
	headings: { fontFamily: FONT_STACK },
	primaryColor: "indigo",
	primaryShade: PRIMARY_SHADE,
});
