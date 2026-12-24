import { Pagination, type PaginationProps } from "@mantine/core";
import { useTranslationShared } from "../../hooks";

export type AppPaginationProps = PaginationProps & { testId?: string };

const resources = {
	label: "general.pagination",
	page: "general.pagination.page",
} as const;

/** Accessible names of the arrow controls, which render only an icon. */
const CONTROL_LABEL_KEYS: Record<string, string> = {
	first: "general.pagination.first",
	last: "general.pagination.last",
	next: "general.pagination.next",
	previous: "general.pagination.previous",
};

/** Page selector inside a labelled navigation landmark; every control has an accessible name. */
export function AppPagination({ testId, ...props }: AppPaginationProps) {
	const { t } = useTranslationShared();

	return (
		<nav aria-label={t(resources.label)} data-testid={testId}>
			<Pagination
				getControlProps={(control) => ({
					"aria-label": t(CONTROL_LABEL_KEYS[control] ?? resources.label),
				})}
				getItemProps={(page) => ({ "aria-label": t(resources.page, { page }) })}
				{...props}
			/>
		</nav>
	);
}
