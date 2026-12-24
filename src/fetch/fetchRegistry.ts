import type { FetchConfigs, FetchHandlers } from "./fetch.types";

export type FetchNamespace = { configs: FetchConfigs; handlers: FetchHandlers };

// Module state of the shared singleton: namespaces registered by FetchProvider.
const namespaces = new Map<string, FetchNamespace>();

export const registerFetchNamespace = (name: string, namespace: FetchNamespace) => {
	namespaces.set(name, namespace);
};

export const getFetchNamespace = (name: string): FetchNamespace => {
	const namespace = namespaces.get(name);
	if (!namespace) throw new Error(`Fetch namespace "${name}" is not registered by a FetchProvider`);
	return namespace;
};
