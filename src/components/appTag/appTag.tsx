import { Badge, type BadgeProps } from "@mantine/core";
import type { PropsWithChildren } from "react";

export type AppTagProps = PropsWithChildren<BadgeProps & { testId?: string }>;

const LIGHT_VARIANT = "light";
/**
 * Light tags keep their color in the tinted background and use near-black text: colored text on a
 * tint (teal, yellow, orange) fails WCAG AA, especially on striped table rows (§23). In dark, near-black
 * would vanish, so the badge's own light-color (shade 3, ADR-018) is used instead.
 */
const LIGHT_TEXT_COLOR = "light-dark(var(--mantine-color-dark-8), var(--badge-color))";

/** Status tag. */
export function AppTag({
	children,
	color,
	testId,
	variant = LIGHT_VARIANT,
	...props
}: AppTagProps) {
	return (
		<Badge
			c={variant === LIGHT_VARIANT ? LIGHT_TEXT_COLOR : undefined}
			color={color}
			data-testid={testId}
			variant={variant}
			{...props}
		>
			{children}
		</Badge>
	);
}
