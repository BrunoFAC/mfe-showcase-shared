import { StoreHelper } from "../helpers";
// Direct import: the navigation barrel imports this store (useNavigation), so the barrel would cycle.
import { type RemoteName, RemoteRegistry } from "../navigation/navigation.paths";

export type RemoteState = { loaded: Record<RemoteName, boolean> };

type RemoteStore = RemoteState & {
	/** Tracks which remotes loaded, so navigation can block unloaded ones. */
	setLoaded: (name: RemoteName, value: boolean) => void;
};

const IDENTIFIER = "remote-store";

const toInitialLoaded = (): Record<RemoteName, boolean> => {
	const entries = Object.values(RemoteRegistry).map(({ name }) => [name, false] as const);
	return Object.fromEntries(entries) as Record<RemoteName, boolean>;
};

export const initialRemoteState: RemoteState = { loaded: toInitialLoaded() };

export const useRemoteStore = StoreHelper.createStore<RemoteStore>(
	(set) => ({
		...initialRemoteState,
		setLoaded: (name, value) =>
			set(
				(state) => {
					state.loaded[name] = value;
				},
				false,
				`${IDENTIFIER}/setLoaded`,
			),
	}),
	{ name: "Shared | Remote" },
);
