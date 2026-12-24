import { MODAL_KIND, useModalStore } from "../store";
import { ConfirmModal } from "./confirmModal";
import { GenericErrorModal } from "./genericErrorModal";

/** Renders the open modals; mounted once by the host's RootLayout. */
export function AppModals() {
	const modals = useModalStore((store) => store.modals);
	const close = useModalStore((store) => store.close);

	return (
		<>
			{modals.map((entry) =>
				entry.kind === MODAL_KIND.confirm ? (
					<ConfirmModal entry={entry} key={entry.id} onClose={close} />
				) : (
					<GenericErrorModal entry={entry} key={entry.id} onClose={close} />
				),
			)}
		</>
	);
}
