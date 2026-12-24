import { afterEach, describe, expect, it } from "vitest";
import { initialSessionState, ROLES, useSessionStore } from "./session.store";
import { decodeSessionToken } from "./sessionToken";

const EMPLOYEE_ID = "E001";

describe("session store token (§19, §29)", () => {
	afterEach(() => {
		useSessionStore.setState(initialSessionState);
	});

	it("re-issues the token for the employee on every role selection", () => {
		const store = useSessionStore.getState();
		store.setSession({
			activeRole: null,
			employeeId: EMPLOYEE_ID,
			roles: [ROLES.viewer, ROLES.admin],
			token: null,
			user: { name: "Ana Silva" },
		});

		useSessionStore.getState().setActiveRole(ROLES.admin);
		expect(decodeSessionToken(useSessionStore.getState().token)).toEqual({
			employeeId: EMPLOYEE_ID,
			role: ROLES.admin,
		});

		useSessionStore.getState().setActiveRole(ROLES.viewer);
		expect(decodeSessionToken(useSessionStore.getState().token)).toEqual({
			employeeId: EMPLOYEE_ID,
			role: ROLES.viewer,
		});
	});

	it("drops the employee and the token on clearSession", () => {
		useSessionStore.getState().setSession({
			activeRole: ROLES.viewer,
			employeeId: EMPLOYEE_ID,
			roles: [ROLES.viewer],
			token: "mock.E001.viewer",
			user: { name: "Ana Silva" },
		});

		useSessionStore.getState().clearSession();

		expect(useSessionStore.getState()).toMatchObject({ employeeId: null, token: null });
	});
});
