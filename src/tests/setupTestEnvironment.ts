import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import { initialModalState, useModalStore } from "../store";

const noop = () => undefined;

/** jsdom lacks matchMedia, ResizeObserver and scrollIntoView, which Mantine uses. */
const installDomShims = () => {
	Object.defineProperty(window, "matchMedia", {
		configurable: true,
		value: (query: string): MediaQueryList => ({
			addEventListener: noop,
			addListener: noop,
			dispatchEvent: () => false,
			matches: false,
			media: query,
			onchange: null,
			removeEventListener: noop,
			removeListener: noop,
		}),
		writable: true,
	});
	Object.defineProperty(window, "ResizeObserver", {
		configurable: true,
		value: function ResizeObserverShim() {
			return { disconnect: noop, observe: noop, unobserve: noop };
		},
		writable: true,
	});
	Element.prototype.scrollIntoView = noop;
	Object.defineProperty(window, "scrollTo", { configurable: true, value: noop, writable: true });
};

/** Shared Vitest setup for every app: jest-dom matchers, DOM shims and cleanup after each test. */
export const setupTestEnvironment = () => {
	installDomShims();
	afterEach(() => {
		cleanup();
		useModalStore.setState(initialModalState);
	});
};
