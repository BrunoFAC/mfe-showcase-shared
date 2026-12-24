import { afterEach, describe, expect, it } from "vitest";
import { DEFAULT_LANGUAGE, i18nInstance, SUPPORTED_LANGUAGES } from "../i18n";
import { initialSessionState, ROLES, useSessionStore } from "./session.store";

const SESSION = {
	activeRole: ROLES.operator,
	roles: [ROLES.viewer, ROLES.operator],
	token: "fake-token",
	user: { name: "Ana" },
};

describe("useSessionStore", () => {
	afterEach(async () => {
		useSessionStore.setState(initialSessionState);
		await i18nInstance.changeLanguage(DEFAULT_LANGUAGE);
	});

	it("stores and clears the session, keeping the language", () => {
		useSessionStore.getState().setSession(SESSION);
		expect(useSessionStore.getState()).toMatchObject(SESSION);

		useSessionStore.getState().clearSession();
		expect(useSessionStore.getState()).toMatchObject({
			activeRole: null,
			language: DEFAULT_LANGUAGE,
			roles: [],
			token: null,
			user: null,
		});
	});

	it("switches the i18n language together with the stored preference", () => {
		useSessionStore.getState().setLanguage(SUPPORTED_LANGUAGES.en);
		expect(useSessionStore.getState().language).toBe(SUPPORTED_LANGUAGES.en);
		expect(i18nInstance.language).toBe(SUPPORTED_LANGUAGES.en);
	});
});
