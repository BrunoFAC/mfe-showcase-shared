import { Stack, Text } from "@mantine/core";
import type { ReactNode } from "react";

export type AppEmptyStateProps = {
	action?: ReactNode;
	description?: string;
	testId?: string;
	title: string;
};

/** Centered message for empty results, errors and missing permissions. */
export function AppEmptyState({ action, description, testId, title }: AppEmptyStateProps) {
	return (
		<Stack align="center" data-testid={testId} gap="xs" py="xl" role="status">
			<Text fw={600} size="lg">
				{title}
			</Text>
			{description && (
				<Text c="dimmed" ta="center">
					{description}
				</Text>
			)}
			{action}
		</Stack>
	);
}
