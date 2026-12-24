import { useMemo } from "react";
import {
	type ConfirmModalOptions,
	type ErrorModalOptions,
	MODAL_KIND,
	useModalStore,
} from "../../store";

/**
 * Opens modals from anywhere. confirm resolves true (confirmed) or false (cancelled or closed);
 * error resolves once the user closes it.
 */
export const useModal = () => {
	const open = useModalStore((store) => store.open);

	return useMemo(
		() => ({
			confirm: (options: ConfirmModalOptions) =>
				new Promise<boolean>((resolve) => {
					open({ ...options, id: crypto.randomUUID(), kind: MODAL_KIND.confirm, resolve });
				}),
			error: (options: ErrorModalOptions) =>
				new Promise<void>((resolve) => {
					open({ ...options, id: crypto.randomUUID(), kind: MODAL_KIND.error, resolve });
				}),
		}),
		[open],
	);
};
