import { useQuery } from "@tanstack/react-query";
import { executeRequest } from "./executeRequest";
import type { UseFetchQueryInput } from "./fetch.types";
import type { FetchError } from "./fetchError";

/** TanStack useQuery bound to a fetch namespace; the query key is [key, data]. */
export const useFetchQuery = <TInput, TOutput>({
	data,
	key,
	method,
	namespace,
	onError,
	options,
	path,
	showLoading,
}: UseFetchQueryInput<TInput, TOutput>) =>
	useQuery<TOutput, FetchError>({
		...options,
		meta: { onError },
		queryFn: ({ signal }) =>
			executeRequest<TInput, TOutput>({ data, method, namespace, path, showLoading }, signal),
		queryKey: [key, data],
	});
