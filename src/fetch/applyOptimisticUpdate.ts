import type { QueryClient, QueryKey } from "@tanstack/react-query";

/** Restores the cache entries an optimistic update replaced. */
export type OptimisticRollback = () => void;

// DECISION: only updates are optimistic. Creation stays pessimistic: lists are paginated on the
// server and the id comes from the backend, so there is no reliable place to put a predicted entity.
/**
 * Optimistic cache write: cancels in-flight fetches of every query matching `queryKey` (a full key or
 * a prefix such as a list key), snapshots them and writes the predicted data into the ones that hold
 * data. Returns the rollback, to call when the request fails.
 */
export const applyOptimisticUpdate = async <TData>(
	queryClient: QueryClient,
	queryKey: QueryKey,
	predict: (current: TData) => TData,
): Promise<OptimisticRollback> => {
	await queryClient.cancelQueries({ queryKey });
	const snapshots = queryClient.getQueriesData<TData>({ queryKey });
	queryClient.setQueriesData<TData>({ queryKey }, (current) =>
		current === undefined ? current : predict(current),
	);
	return () => {
		for (const [key, data] of snapshots) queryClient.setQueryData(key, data);
	};
};
