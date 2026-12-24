import { useCallback, useMemo } from "react";
import { type NavigateOptions, useLocation, useNavigate } from "react-router";
import { useRemoteStore } from "../store/remote.store";
import { Logger } from "../utils";
import { NavigationHelper } from "./navigation.helper";
import { ModuleBoundary, Paths, type RemoteBoundary, RemoteRegistry } from "./navigation.paths";

const LOG_AREA = "Navigation";
const PATH_SEPARATOR = "/";
const QUERY_OR_HASH = /[?#]/;

const longestFirst = (left: string, right: string) => right.length - left.length;

/** Longest boundary that owns the path: safe with overlapping prefixes. */
const findBoundary = (path: string, boundaries: readonly string[]) =>
	[...boundaries]
		.sort(longestFirst)
		.find((value) => path === value || path.startsWith(`${value}${PATH_SEPARATOR}`));

const toPathname = (destination: string) => destination.split(QUERY_OR_HASH)[0] ?? destination;

const isRemoteBoundary = (value: string): value is RemoteBoundary =>
	Object.hasOwn(RemoteRegistry, value);

/** Resolves a relative segment against the boundary of the current path. Absolute paths pass through. */
export const resolvePath = (input: string, pathname: string = window.location.pathname): string => {
	if (input.startsWith(PATH_SEPARATOR)) return input;

	const boundary = findBoundary(pathname, Object.values(ModuleBoundary));
	if (!boundary) {
		Logger.error(LOG_AREA, "Unable to resolve boundary", { input, pathname });
		return Paths.screenError;
	}

	return input ? `${boundary}${PATH_SEPARATOR}${input}` : boundary;
};

/** True when the destination belongs to a remote that did not load. */
export const shouldBreakNavigation = (
	destination: string,
	loadedRemotes: Record<string, boolean>,
): boolean => {
	const boundary = findBoundary(toPathname(destination), Object.keys(RemoteRegistry));
	if (!boundary || !isRemoteBoundary(boundary)) return false;
	return !loadedRemotes[RemoteRegistry[boundary].name];
};

/** Navigation that understands hybrid routes, blocks unloaded remotes and runs the middlewares. */
export const useNavigation = () => {
	const reactNavigate = useNavigate();
	const { pathname } = useLocation();
	const loadedRemotes = useRemoteStore((store) => store.loaded);

	const navigate = useCallback(
		async (input: string, options?: NavigateOptions) => {
			const destination = resolvePath(input, pathname);

			if (shouldBreakNavigation(destination, loadedRemotes)) {
				void reactNavigate(Paths.screenError);
				return;
			}

			if (!(await NavigationHelper.runMiddleware(destination))) return;

			void reactNavigate(destination, options);
		},
		[loadedRemotes, pathname, reactNavigate],
	);

	const back = useCallback(() => {
		void reactNavigate(-1);
	}, [reactNavigate]);

	return useMemo(() => ({ back, navigate }), [back, navigate]);
};
