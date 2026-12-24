import { StoreHelper } from "../helpers";

/** Loader id used by the host for requests with showLoading = true. */
export const GLOBAL_LOADER_ID = "global";

export type LoaderState = { pending: Record<string, number> };

type LoaderStore = LoaderState & {
	close: (id: string) => void;
	open: (id: string) => void;
};

const IDENTIFIER = "loader-store";

export const initialLoaderState: LoaderState = { pending: {} };

/** Counts open requests per loader id, so overlapping requests keep the loader visible. */
export const useLoaderStore = StoreHelper.createStore<LoaderStore>(
	(set) => ({
		...initialLoaderState,
		close: (id) =>
			set(
				(state) => {
					state.pending[id] = Math.max((state.pending[id] ?? 0) - 1, 0);
				},
				false,
				`${IDENTIFIER}/close`,
			),
		open: (id) =>
			set(
				(state) => {
					state.pending[id] = (state.pending[id] ?? 0) + 1;
				},
				false,
				`${IDENTIFIER}/open`,
			),
	}),
	{ name: "Shared | Loader" },
);
