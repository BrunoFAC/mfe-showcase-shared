import { Drawer, Group, Stack } from "@mantine/core";
import type { PropsWithChildren, ReactNode } from "react";
import { useRestoreFocus } from "../../hooks";
import type { DrawerSize } from "../../store";

export type GenericDrawerProps = PropsWithChildren<{
	footer?: ReactNode;
	onClose: () => void;
	opened: boolean;
	size?: DrawerSize;
	title: string;
}>;

/** Side panel with header, content and footer; focus is trapped and restored (S4). */
export function GenericDrawer({
	children,
	footer,
	onClose,
	opened,
	size = "md",
	title,
}: GenericDrawerProps) {
	useRestoreFocus();

	return (
		<Drawer
			onClose={onClose}
			opened={opened}
			padding="lg"
			position="right"
			size={size}
			title={title}
		>
			<Stack gap="lg">
				{children}
				{footer && <Group justify="flex-end">{footer}</Group>}
			</Stack>
		</Drawer>
	);
}
