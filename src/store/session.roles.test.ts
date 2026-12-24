import { afterEach, describe, expect, it } from "vitest";
import { DEFAULT_LANGUAGE, i18nInstance, LANGUAGE_STORAGE_KEY } from "../i18n";
import { initialSessionState, ROLES, useSessionStore } from "./session.store";

const SESSION = {
	activeRole: ROLES.admin,
	roles: [ROLES.viewer, ROLES.admin],
	token: "fake-token",
	user: { name: "Ana" },
};

describe("useSessionStore roles", () => {
	afterEach(async () => {
		useSessionStore.setState(initialSessionState);
		localStorage.clear();
		await i18nInstance.changeLanguage(DEFAULT_LANGUAGE);
	});

	it("clears only the active role when switching role", () => {
		useSessionStore.getState().setSession(SESSION);
		useSessionStore.getState().clearActiveRole();

		expect(useSessionStore.getState()).toMatchObject({ ...SESSION, activeRole: null });
	});

	it("sets the active role chosen on the role selection", () => {
		useSessionStore.getState().setSession({ ...SESSION, activeRole: null });
		useSessionStore.getState().setActiveRole(ROLES.viewer);

		expect(useSessionStore.getState().activeRole).toBe(ROLES.viewer);
	});

	it("persists the language preference", () => {
		useSessionStore.getState().setLanguage("en");
		expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("en");
	});
});
