import type { PropsWithChildren } from "react";
import { useHasRole, useTranslationShared } from "../../hooks";
import type { Role } from "../../store";
import { AppEmptyState } from "../appEmptyState";

export type PermissionGateProps = PropsWithChildren<{ minimum: Role }>;

const resources = {
	description: "permission.description",
	title: "permission.title",
} as const;

/** Renders its children only for `minimum` and higher roles; otherwise a "no permission" state. */
export function PermissionGate({ children, minimum }: PermissionGateProps) {
	const { t } = useTranslationShared();
	const isAllowed = useHasRole(minimum);

	if (!isAllowed) {
		return (
			<AppEmptyState
				description={t(resources.description)}
				testId="no-permission"
				title={t(resources.title)}
			/>
		);
	}

	return children;
}
