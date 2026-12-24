import { Group, Stack, Title } from "@mantine/core";
import type { PropsWithChildren, ReactNode } from "react";

export type AppPageLayoutProps = PropsWithChildren<{ actions?: ReactNode; title: string }>;

/** Screen frame: page heading, optional actions and the content below. */
export function AppPageLayout({ actions, children, title }: AppPageLayoutProps) {
	return (
		<Stack gap="lg">
			<Group align="center" justify="space-between" wrap="wrap">
				<Title order={1} size="h2">
					{title}
				</Title>
				{actions && <Group gap="sm">{actions}</Group>}
			</Group>
			{children}
		</Stack>
	);
}
