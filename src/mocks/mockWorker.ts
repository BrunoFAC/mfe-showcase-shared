import type { RequestHandler } from "msw";
import { type SetupWorker, setupWorker } from "msw/browser";

const MOCK_SERVICE_WORKER_FILE = "mockServiceWorker.js";
const ROOT_BASE_PATH = "/";
const UNHANDLED_REQUEST_STRATEGY = "bypass";

type WorkerStartOptions = Parameters<SetupWorker["start"]>[0];

export type MockWorker = {
	/** Starts the worker (idempotent); resolves once requests are intercepted. */
	start: () => Promise<void>;
	/** Adds handlers at runtime (the host adds the remotes' handlers once they load). */
	use: (handlers: RequestHandler[]) => void;
};

export type MockWorkerOptions = {
	/** Path the app is served under ("/…/"): the worker script lives there and controls that scope. */
	basePath?: string;
};

/** Options of worker.start(): the worker script and its scope live under the app's base path. */
export const toWorkerStartOptions = (basePath = ROOT_BASE_PATH): WorkerStartOptions => ({
	onUnhandledRequest: UNHANDLED_REQUEST_STRATEGY,
	quiet: !import.meta.env.DEV,
	serviceWorker: {
		options: { scope: basePath },
		url: `${basePath}${MOCK_SERVICE_WORKER_FILE}`,
	},
});

/**
 * MSW browser worker over `initialHandlers`, created on first use: setupWorker throws outside a
 * browser, so importing this module stays safe in tests.
 */
export const createMockWorker = (
	initialHandlers: RequestHandler[],
	{ basePath = ROOT_BASE_PATH }: MockWorkerOptions = {},
): MockWorker => {
	const holder: { current?: SetupWorker; started?: Promise<void> } = {};
	const getWorker = () => {
		holder.current ??= setupWorker(...initialHandlers);
		return holder.current;
	};

	return {
		// One start per worker: a second call (React StrictMode re-running the effect) reuses the first
		// promise instead of making MSW configure an already enabled network. A failed start can retry.
		start: () => {
			holder.started ??= getWorker()
				.start(toWorkerStartOptions(basePath))
				.then(
					() => undefined,
					(error: unknown) => {
						holder.started = undefined;
						throw error;
					},
				);
			return holder.started;
		},
		use: (handlers) => {
			if (handlers.length > 0) getWorker().use(...handlers);
		},
	};
};
