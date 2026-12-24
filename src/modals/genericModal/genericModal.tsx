import { Group, Modal, Stack } from "@mantine/core";
import type { PropsWithChildren, ReactNode } from "react";
import { useRestoreFocus } from "../../hooks";

export type GenericModalProps = PropsWithChildren<{
	footer?: ReactNode;
	onClose: () => void;
	opened: boolean;
	title: string;
}>;

/** Base dialog: title, content and footer actions; Mantine traps and restores the focus (S4). */
export function GenericModal({ children, footer, onClose, opened, title }: GenericModalProps) {
	useRestoreFocus();

	return (
		<Modal centered onClose={onClose} opened={opened} title={title}>
			<Stack gap="lg">
				{children}
				{footer && <Group justify="flex-end">{footer}</Group>}
			</Stack>
		</Modal>
	);
}
