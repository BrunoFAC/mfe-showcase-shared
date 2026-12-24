import { beforeEach, describe, expect, it, vi } from "vitest";
import { toWorkerStartOptions } from "./mockWorker";

const mocks = vi.hoisted(() => ({ setupWorker: vi.fn(), start: vi.fn() }));

vi.mock("msw/browser", () => ({ setupWorker: mocks.setupWorker }));

describe("toWorkerStartOptions", () => {
	it.each([
		[undefined, "/mockServiceWorker.js", "/"],
		["/mfe-showcase-host/", "/mfe-showcase-host/mockServiceWorker.js", "/mfe-showcase-host/"],
	])("registers the worker script and scope for base path %s", (basePath, url, scope) => {
		expect(toWorkerStartOptions(basePath)).toMatchObject({
			onUnhandledRequest: "bypass",
			serviceWorker: { options: { scope }, url },
		});
	});
});

/**
 * The test setup already loaded mockWorker (and the real msw/browser) through shared/mocks, so each
 * test re-imports it after resetting the module registry, which makes it pick up the msw/browser mock.
 */
const loadCreateMockWorker = async () => {
	vi.resetModules();
	return (await import("./mockWorker")).createMockWorker;
};

describe("createMockWorker start", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mocks.start.mockResolvedValue(undefined);
		mocks.setupWorker.mockReturnValue({ start: mocks.start, use: vi.fn() });
	});

	it("starts the worker once when start is called twice (React StrictMode)", async () => {
		const worker = (await loadCreateMockWorker())([]);

		await expect(Promise.all([worker.start(), worker.start()])).resolves.toEqual([
			undefined,
			undefined,
		]);
		await worker.start();

		expect(mocks.start).toHaveBeenCalledTimes(1);
	});

	it("can start again after a failed start", async () => {
		const failure = new Error("registration failed");
		mocks.start.mockRejectedValueOnce(failure);
		const worker = (await loadCreateMockWorker())([]);

		await expect(worker.start()).rejects.toBe(failure);
		await worker.start();

		expect(mocks.start).toHaveBeenCalledTimes(2);
	});
});
