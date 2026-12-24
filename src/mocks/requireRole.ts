import { HTTP_STATUS } from "../constants";
import { hasRoleAtLeast } from "../helpers";
import type { Role, SessionClaims } from "../store";
import { mockError, type RpcRequest } from "./mockResponse";

const UNAUTHORIZED_ERROR = { code: "UNAUTHORIZED", message: "Missing or invalid session token" };
const FORBIDDEN_ERROR = { code: "FORBIDDEN", message: "Role not allowed for this operation" };

/**
 * Server-side role check of the mock API (§29): 401 without a valid session token, 403 when the
 * token's role is below `minRole`; otherwise resolves with the caller's session.
 */
export const requireRole = (
	request: RpcRequest,
	minRole: Role,
	resolve: (session: SessionClaims) => Response | Promise<Response>,
) => {
	const { session } = request;
	if (!session) return mockError(HTTP_STATUS.unauthorized, [UNAUTHORIZED_ERROR]);
	if (!hasRoleAtLeast(session.role, minRole)) {
		return mockError(HTTP_STATUS.forbidden, [FORBIDDEN_ERROR]);
	}
	return resolve(session);
};
