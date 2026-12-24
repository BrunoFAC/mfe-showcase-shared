import { Button, Text } from "@mantine/core";
import { useTranslationShared } from "../../hooks";
import type { ConfirmModalEntry } from "../../store";
import { GenericModal } from "../genericModal";

export type ConfirmModalProps = { entry: ConfirmModalEntry; onClose: (id: string) => void };

const resources = { cancel: "modals.cancel", confirm: "modals.confirm" } as const;
const DANGER_COLOR = "red";

/** Confirmation dialog; resolves true on confirm, false on cancel or close. */
export function ConfirmModal({ entry, onClose }: ConfirmModalProps) {
	const { t } = useTranslationShared();

	const settle = (isConfirmed: boolean) => {
		entry.resolve(isConfirmed);
		onClose(entry.id);
	};

	return (
		<GenericModal
			footer={
				<>
					<Button onClick={() => settle(false)} variant="default">
						{entry.cancelLabel ?? t(resources.cancel)}
					</Button>
					<Button
						color={entry.isDanger ? DANGER_COLOR : undefined}
						data-autofocus
						onClick={() => settle(true)}
					>
						{entry.confirmLabel ?? t(resources.confirm)}
					</Button>
				</>
			}
			onClose={() => settle(false)}
			opened
			title={entry.title}
		>
			<Text>{entry.message}</Text>
		</GenericModal>
	);
}
