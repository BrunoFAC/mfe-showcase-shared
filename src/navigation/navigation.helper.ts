/** Returns false to cancel the navigation (e.g. unsaved changes that the user wants to keep). */
export type NavigationMiddleware = (destination: string) => boolean | Promise<boolean>;

// Module state of the shared singleton: one registry for the whole page.
const middlewares = new Map<string, NavigationMiddleware>();

const registerMiddleware = (id: string, middleware: NavigationMiddleware) => {
	middlewares.set(id, middleware);
};

const unregisterMiddleware = (id: string) => {
	middlewares.delete(id);
};

const hasMiddleware = () => middlewares.size > 0;

/** Runs the middlewares in registration order; the first false cancels the navigation. */
const runMiddleware = async (destination: string) => {
	for (const middleware of middlewares.values()) {
		if (!(await middleware(destination))) return false;
	}
	return true;
};

export const NavigationHelper = {
	hasMiddleware,
	registerMiddleware,
	runMiddleware,
	unregisterMiddleware,
};
