/** CSS variables of the app theme, set per scheme by AppThemeProvider's CSS variables resolver (ADR-018). */
export const THEME_VARIABLES = {
	/** Outline of an unchecked radio. */
	radioBorder: "--app-radio-border",
	/** Fill of a timeline bullet (the card surface). */
	timelineBullet: "--app-timeline-bullet",
	/** Fill of the timeline bullet of the current step. */
	timelineCurrentBullet: "--app-timeline-current-bullet",
} as const;

/** Mantine variables the unchecked radio outline reads (Radio.css): gray 4 in light, dark 4 in dark. */
export const MANTINE_RADIO_BORDERS = ["--mantine-color-gray-4", "--mantine-color-dark-4"] as const;

/** `var(--name)` reference to a CSS variable. */
export const themeVar = (name: string) => `var(${name})`;
