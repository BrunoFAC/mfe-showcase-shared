import type { PropsWithChildren } from "react";
import type { FetchHandlers } from "./fetch.types";
import { FetchProvider } from "./fetchProvider";

export const FETCH_TEST_NAMESPACE = "fetchTest";
export const FETCH_TEST_BASE_URL = "https://api.example.com";

export type FetchTestProviderProps = PropsWithChildren<{ handlers: FetchHandlers }>;

/** FetchProvider with test configs (no retries, no cache) for the fetch layer's own tests. */
export function FetchTestProvider({ children, handlers }: FetchTestProviderProps) {
	return (
		<FetchProvider
			configs={{ baseUrl: FETCH_TEST_BASE_URL, cache: { cacheTime: 0, staleTime: 0 }, retry: 0 }}
			handlers={handlers}
			namespace={FETCH_TEST_NAMESPACE}
		>
			{children}
		</FetchProvider>
	);
}
