import { Card, type CardProps } from "@mantine/core";
import type { PropsWithChildren } from "react";

export type AppCardProps = PropsWithChildren<CardProps & { testId?: string }>;

/** Bordered card. */
export function AppCard({ children, testId, withBorder = true, ...props }: AppCardProps) {
	return (
		<Card data-testid={testId} withBorder={withBorder} {...props}>
			{children}
		</Card>
	);
}
