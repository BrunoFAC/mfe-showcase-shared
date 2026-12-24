import { SimpleGrid, type SimpleGridProps } from "@mantine/core";
import type { PropsWithChildren } from "react";

export type AppSimpleGridProps = PropsWithChildren<SimpleGridProps & { testId?: string }>;

/** Responsive equal-width grid. */
export function AppSimpleGrid({ children, testId, ...props }: AppSimpleGridProps) {
	return (
		<SimpleGrid data-testid={testId} {...props}>
			{children}
		</SimpleGrid>
	);
}
