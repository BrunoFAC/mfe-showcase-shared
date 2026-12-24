import type { ReactNode } from "react";
import { StoreHelper } from "../helpers";

export type DrawerSize = "sm" | "md" | "lg";

/**
 * The drawer keeps render functions, not React elements: Immer freezes stored state deeply, and
 * frozen elements would break React's own bookkeeping.
 */
export type DrawerOptions = {
	renderContent: () => ReactNode;
	renderFooter?: () => ReactNode;
	size?: DrawerSize;
	title: string;
};

export type DrawerState = { drawer: DrawerOptions | null };

type DrawerStore = DrawerState & {
	close: () => void;
	open: (drawer: DrawerOptions) => void;
};

const IDENTIFIER = "drawer-store";

export const initialDrawerState: DrawerState = { drawer: null };

/** The open drawer (one at a time), rendered by AppDrawers in the host. */
export const useDrawerStore = StoreHelper.createStore<DrawerStore>(
	(set) => ({
		...initialDrawerState,
		close: () =>
			set(
				(state) => {
					state.drawer = null;
				},
				false,
				`${IDENTIFIER}/close`,
			),
		open: (drawer) =>
			set(
				(state) => {
					state.drawer = drawer;
				},
				false,
				`${IDENTIFIER}/open`,
			),
	}),
	{ name: "Shared | Drawer" },
);
