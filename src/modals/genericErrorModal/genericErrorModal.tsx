import { Button, Group, Text, ThemeIcon } from "@mantine/core";
import { IconAlertTriangle } from "@tabler/icons-react";
import { useTranslationShared } from "../../hooks";
import type { ErrorModalEntry } from "../../store";
import { GenericModal } from "../genericModal";

export type GenericErrorModalProps = { entry: ErrorModalEntry; onClose: (id: string) => void };

const resources = { close: "modals.close" } as const;
const ERROR_COLOR = "red";
const ICON_SIZE = 18;

/** Error dialog with a single close action. */
export function GenericErrorModal({ entry, onClose }: GenericErrorModalProps) {
	const { t } = useTranslationShared();

	const close = () => {
		entry.resolve();
		onClose(entry.id);
	};

	return (
		<GenericModal
			footer={
				<Button data-autofocus onClick={close}>
					{entry.closeLabel ?? t(resources.close)}
				</Button>
			}
			onClose={close}
			opened
			title={entry.title}
		>
			<Group align="flex-start" wrap="nowrap">
				<ThemeIcon color={ERROR_COLOR} variant="light">
					<IconAlertTriangle size={ICON_SIZE} />
				</ThemeIcon>
				<Text>{entry.message}</Text>
			</Group>
		</GenericModal>
	);
}
