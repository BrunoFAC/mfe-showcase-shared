import { Title, type TitleProps } from "@mantine/core";
import type { PropsWithChildren } from "react";

export type AppTitleProps = PropsWithChildren<TitleProps & { testId?: string }>;

/** Heading (h1–h6 through `order`). */
export function AppTitle({ children, testId, ...props }: AppTitleProps) {
	return (
		<Title data-testid={testId} {...props}>
			{children}
		</Title>
	);
}
