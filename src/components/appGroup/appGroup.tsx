import { Group, type GroupProps } from "@mantine/core";
import type { PropsWithChildren } from "react";

export type AppGroupProps = PropsWithChildren<GroupProps & { testId?: string }>;

/** Horizontal layout with theme spacing. */
export function AppGroup({ children, testId, ...props }: AppGroupProps) {
	return (
		<Group data-testid={testId} {...props}>
			{children}
		</Group>
	);
}
