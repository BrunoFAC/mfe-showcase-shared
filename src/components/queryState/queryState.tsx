import { Skeleton, Stack } from "@mantine/core";
import type { PropsWithChildren, ReactNode } from "react";
import { useTranslationShared } from "../../hooks";
import { AppButton } from "../appButton";
import { AppEmptyState } from "../appEmptyState";

/** The part of a TanStack query result QueryState needs. */
export type QueryStateQuery = {
	isError: boolean;
	isLoading: boolean;
	refetch: () => unknown;
};

export type QueryStateProps = PropsWithChildren<{
	emptyTitle?: string;
	isEmpty?: boolean;
	query: QueryStateQuery;
	/** Placeholder shaped like the content (AppTableSkeleton, AppCardSkeleton); default: generic bars. */
	skeleton?: ReactNode;
	skeletonRows?: number;
}>;

const DEFAULT_SKELETON_ROWS = 3;

const resources = {
	empty: "general.empty",
	error: "general.error.title",
	loading: "general.loading",
	retry: "general.retry",
} as const;

const toSkeletonKeys = (count: number) => Array.from({ length: count }, (_, row) => `row-${row}`);

/** Loading (skeleton) / error (retry) / empty / content switch used by every data screen. */
export function QueryState({
	children,
	emptyTitle,
	isEmpty = false,
	query,
	skeleton,
	skeletonRows = DEFAULT_SKELETON_ROWS,
}: QueryStateProps) {
	const { t } = useTranslationShared();

	if (query.isLoading) {
		return (
			<Stack aria-busy="true" aria-label={t(resources.loading)} gap="sm" role="status">
				{skeleton ?? toSkeletonKeys(skeletonRows).map((key) => <Skeleton height={36} key={key} />)}
			</Stack>
		);
	}

	if (query.isError) {
		return (
			<AppEmptyState
				action={
					<AppButton onClick={() => void query.refetch()} variant="light">
						{t(resources.retry)}
					</AppButton>
				}
				title={t(resources.error)}
			/>
		);
	}

	if (isEmpty) return <AppEmptyState title={emptyTitle ?? t(resources.empty)} />;

	return children;
}
