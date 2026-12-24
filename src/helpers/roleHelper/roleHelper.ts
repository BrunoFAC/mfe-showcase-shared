import type { Role } from "../../store";

/** Privilege order of the roles: each role can do everything the previous ones can. */
const ROLE_RANK = {
	viewer: 0,
	operator: 1,
	admin: 2,
} as const satisfies Record<Role, number>;

export const isRole = (value: unknown): value is Role =>
	typeof value === "string" && Object.hasOwn(ROLE_RANK, value);

/** Every role, lowest privilege first. */
export const ROLES_BY_RANK: Role[] = Object.keys(ROLE_RANK).filter(isRole);

/** True when the role is at least `minimum` (no role → false). */
export const hasRoleAtLeast = (role: Role | null | undefined, minimum: Role) =>
	role ? ROLE_RANK[role] >= ROLE_RANK[minimum] : false;
