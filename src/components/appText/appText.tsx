import { Text, type TextProps } from "@mantine/core";
import type { PropsWithChildren } from "react";

export type AppTextProps = PropsWithChildren<TextProps & { id?: string; testId?: string }>;

/** Body text. */
export function AppText({ children, testId, ...props }: AppTextProps) {
	return (
		<Text data-testid={testId} {...props}>
			{children}
		</Text>
	);
}
