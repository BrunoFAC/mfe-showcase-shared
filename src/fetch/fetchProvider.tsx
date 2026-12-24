import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type PropsWithChildren, useState } from "react";
import type { FetchConfigs, FetchErrorCallback, FetchHandlers } from "./fetch.types";
import { FetchError } from "./fetchError";
import { getFetchNamespace, registerFetchNamespace } from "./fetchRegistry";

const MS_PER_SECOND = 1000;
const DEFAULT_QUERY_RETRY = 1;
const MUTATION_RETRY = 0;

export type FetchProviderProps = PropsWithChildren<{
	configs: FetchConfigs;
	handlers: FetchHandlers;
	namespace: string;
}>;

/** Calls the global handler (read at error time, so it is never stale) when the hook asks for it. */
const propagate = (namespace: string, error: unknown, onError?: FetchErrorCallback) => {
	if (error instanceof FetchError && onError?.(error)) {
		getFetchNamespace(namespace).handlers.onError?.(error);
	}
};

/** Registers a fetch namespace and owns the single QueryClient of the page. */
export function FetchProvider({ children, configs, handlers, namespace }: FetchProviderProps) {
	registerFetchNamespace(namespace, { configs, handlers });

	const [queryClient] = useState(
		() =>
			new QueryClient({
				queryCache: new QueryCache({
					onError: (error, query) => propagate(namespace, error, query.meta?.onError),
				}),
				mutationCache: new MutationCache({
					onError: (error, _variables, _context, mutation) =>
						propagate(namespace, error, mutation.meta?.onError),
				}),
				defaultOptions: {
					queries: {
						gcTime: configs.cache.cacheTime * MS_PER_SECOND,
						retry: configs.retry ?? DEFAULT_QUERY_RETRY,
						staleTime: configs.cache.staleTime * MS_PER_SECOND,
					},
					mutations: { retry: MUTATION_RETRY },
				},
			}),
	);

	return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
