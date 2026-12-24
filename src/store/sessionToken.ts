import { isRole } from "../helpers";
import type { Role } from "./session.store";

const TOKEN_PREFIX = "mock";
const TOKEN_SEPARATOR = ".";
const TOKEN_PARTS = 3;
const BEARER_PATTERN = /^Bearer\s+/i;

/** What the mock API reads from a session token: who is calling and with which active role. */
export type SessionClaims = { employeeId: string; role: Role };

// DECISION: the mock token is a readable "mock.<employeeId>.<role>" string, re-issued on every
// role change. A real backend issues and verifies signed tokens; this only drives the mock API (§29).
export const encodeSessionToken = ({ employeeId, role }: SessionClaims) =>
	[TOKEN_PREFIX, employeeId, role].join(TOKEN_SEPARATOR);

/** Claims of an `Authorization` header value or a bare token; anything malformed yields none. */
export const decodeSessionToken = (value: string | null | undefined): SessionClaims | undefined => {
	if (!value) return undefined;
	const parts = value.replace(BEARER_PATTERN, "").split(TOKEN_SEPARATOR);
	if (parts.length !== TOKEN_PARTS) return undefined;
	const [prefix, employeeId, role] = parts;
	if (prefix !== TOKEN_PREFIX || !employeeId || !isRole(role)) return undefined;
	return { employeeId, role };
};
