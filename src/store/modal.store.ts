import { StoreHelper } from "../helpers";

export const MODAL_KIND = {
	confirm: "confirm",
	error: "error",
} as const;

export type ConfirmModalOptions = {
	cancelLabel?: string;
	confirmLabel?: string;
	/** Destructive action: the confirm button is red. */
	isDanger?: boolean;
	message: string;
	title: string;
};

export type ErrorModalOptions = { closeLabel?: string; message: string; title: string };

export type ConfirmModalEntry = ConfirmModalOptions & {
	id: string;
	kind: typeof MODAL_KIND.confirm;
	/** Settles the promise returned by useModal().confirm. */
	resolve: (isConfirmed: boolean) => void;
};

export type ErrorModalEntry = ErrorModalOptions & {
	id: string;
	kind: typeof MODAL_KIND.error;
	/** Settles the promise returned by useModal().error. */
	resolve: () => void;
};

export type ModalEntry = ConfirmModalEntry | ErrorModalEntry;

export type ModalState = { modals: ModalEntry[] };

type ModalStore = ModalState & {
	close: (id: string) => void;
	open: (entry: ModalEntry) => void;
};

const IDENTIFIER = "modal-store";

export const initialModalState: ModalState = { modals: [] };

/** Open modals, rendered by AppModals in the host. */
export const useModalStore = StoreHelper.createStore<ModalStore>(
	(set) => ({
		...initialModalState,
		close: (id) =>
			set(
				(state) => {
					state.modals = state.modals.filter((modal) => modal.id !== id);
				},
				false,
				`${IDENTIFIER}/close`,
			),
		open: (entry) =>
			set(
				(state) => {
					state.modals.push(entry);
				},
				false,
				`${IDENTIFIER}/open`,
			),
	}),
	{ name: "Shared | Modal" },
);
