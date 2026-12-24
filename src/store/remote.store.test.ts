import { beforeEach, describe, expect, it } from "vitest";
import { initialRemoteState, useRemoteStore } from "./remote.store";

describe("useRemoteStore", () => {
	beforeEach(() => {
		useRemoteStore.setState(initialRemoteState);
	});

	it("derives one not-loaded flag per registered remote", () => {
		expect(useRemoteStore.getState().loaded).toEqual({ catalog: false, orders: false });
	});

	it("marks a remote as loaded without touching the others", () => {
		useRemoteStore.getState().setLoaded("catalog", true);
		expect(useRemoteStore.getState().loaded).toEqual({ catalog: true, orders: false });
	});
});
