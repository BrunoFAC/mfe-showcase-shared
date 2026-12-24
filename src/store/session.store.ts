import { StoreHelper } from "../helpers";
import { type AppLanguage, DEFAULT_LANGUAGE, i18nInstance, persistLanguage } from "../i18n";
import { encodeSessionToken } from "./sessionToken";

export const ROLES = {
	viewer: "viewer",
	operator: "operator",
	admin: "admin",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export type SessionUser = { name: string };

export type SessionState = {
	activeRole: Role | null;
	/** Employee id of the session (owner of the orders it creates, §12.5). */
	employeeId: string | null;
	language: AppLanguage;
	roles: Role[];
	/** Fake mock token kept in memory only (§19, §29); carries the employee and the active role. */
	token: string | null;
	user: SessionUser | null;
};

export type SessionInput = Pick<SessionState, "activeRole" | "roles" | "token" | "user"> &
	Partial<Pick<SessionState, "employeeId">>;

type SessionStore = SessionState & {
	/** Switch role: keeps the employee, drops the active role (§19). */
	clearActiveRole: () => void;
	clearSession: () => void;
	/** Selects the active role and re-issues the token for it. */
	setActiveRole: (role: Role) => void;
	setLanguage: (language: AppLanguage) => void;
	setSession: (session: SessionInput) => void;
};

const IDENTIFIER = "session-store";

export const initialSessionState: SessionState = {
	activeRole: null,
	employeeId: null,
	language: DEFAULT_LANGUAGE,
	roles: [],
	token: null,
	user: null,
};

export const useSessionStore = StoreHelper.createStore<SessionStore>(
	(set) => ({
		...initialSessionState,
		clearActiveRole: () =>
			set(
				(state) => {
					state.activeRole = null;
				},
				false,
				`${IDENTIFIER}/clearActiveRole`,
			),
		clearSession: () =>
			set(
				(state) => {
					state.activeRole = null;
					state.employeeId = null;
					state.roles = [];
					state.token = null;
					state.user = null;
				},
				false,
				`${IDENTIFIER}/clearSession`,
			),
		setLanguage: (language) => {
			void i18nInstance.changeLanguage(language);
			persistLanguage(language);
			set(
				(state) => {
					state.language = language;
				},
				false,
				`${IDENTIFIER}/setLanguage`,
			);
		},
		setActiveRole: (role) =>
			set(
				(state) => {
					state.activeRole = role;
					if (state.employeeId) {
						state.token = encodeSessionToken({ employeeId: state.employeeId, role });
					}
				},
				false,
				`${IDENTIFIER}/setActiveRole`,
			),
		setSession: (session) =>
			set(
				(state) => {
					Object.assign(state, session);
				},
				false,
				`${IDENTIFIER}/setSession`,
			),
	}),
	{ name: "Shared | Session" },
);
