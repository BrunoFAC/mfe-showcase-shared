import { Paper, type PaperProps } from "@mantine/core";
import type { PropsWithChildren } from "react";

export type AppBoxProps = PropsWithChildren<PaperProps & { testId?: string }>;

/** Surface that groups content. */
export function AppBox({ children, testId, ...props }: AppBoxProps) {
	return (
		<Paper data-testid={testId} {...props}>
			{children}
		</Paper>
	);
}
