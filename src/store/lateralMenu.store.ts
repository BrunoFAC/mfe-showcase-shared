import { StoreHelper } from "../helpers";
import type { FederatedMenuBuilder } from "../types";

export type LateralMenuState = { menuBuilders: FederatedMenuBuilder[] };

type LateralMenuStore = LateralMenuState & {
	reset: () => void;
	/** Builders exposed by the loaded remotes, in registration order. */
	setMenuBuilders: (menuBuilders: FederatedMenuBuilder[]) => void;
};

const IDENTIFIER = "lateral-menu-store";

export const initialLateralMenuState: LateralMenuState = { menuBuilders: [] };

export const useLateralMenuStore = StoreHelper.createStore<LateralMenuStore>(
	(set) => ({
		...initialLateralMenuState,
		reset: () =>
			set(
				(state) => {
					state.menuBuilders = [];
				},
				false,
				`${IDENTIFIER}/reset`,
			),
		setMenuBuilders: (menuBuilders) =>
			set(
				(state) => {
					state.menuBuilders = menuBuilders;
				},
				false,
				`${IDENTIFIER}/setMenuBuilders`,
			),
	}),
	{ name: "Shared | Lateral menu" },
);
