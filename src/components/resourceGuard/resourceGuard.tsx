import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";
import { isForbiddenError, isNotFoundError } from "../../helpers";
import { Paths } from "../../navigation";
import { NotFoundState } from "../notFoundState";

export type ResourceGuardProps = PropsWithChildren<{
	/** Error of the screen's detail query. */
	error: unknown;
	/** False when the id in the URL is missing or not a positive integer (no request was sent). */
	isValidId: boolean;
}>;

/**
 * Detail-screen guard (§12.5): an invalid id or a 404 renders the not-found state; a 403 redirects
 * home. Anything else renders the screen, which handles loading and other errors itself.
 */
export function ResourceGuard({ children, error, isValidId }: ResourceGuardProps) {
	if (isForbiddenError(error)) return <Navigate replace to={Paths.home} />;
	if (!isValidId || isNotFoundError(error)) return <NotFoundState />;
	return children;
}
