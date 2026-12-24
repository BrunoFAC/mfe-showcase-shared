import { hasRoleAtLeast } from "../../helpers";
import { type Role, useSessionStore } from "../../store";

/** True when the active role is at least `minimum`; actions the user cannot perform are hidden (§12.5). */
export const useHasRole = (minimum: Role) =>
	useSessionStore((store) => hasRoleAtLeast(store.activeRole, minimum));
