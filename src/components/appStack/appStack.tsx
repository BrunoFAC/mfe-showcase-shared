import { Stack, type StackProps } from "@mantine/core";
import type { PropsWithChildren } from "react";

export type AppStackProps = PropsWithChildren<StackProps & { testId?: string }>;

/** Vertical layout with theme spacing. */
export function AppStack({ children, testId, ...props }: AppStackProps) {
	return (
		<Stack data-testid={testId} {...props}>
			{children}
		</Stack>
	);
}
