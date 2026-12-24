import { create, type StateCreator } from "zustand";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

type StoreOptions = { name: string };

/** Creates a Zustand store with immer and Redux DevTools (dev only), named "<App> | <Store>". */
export const createStore = <T extends object>(
	initializer: StateCreator<T, [["zustand/devtools", never], ["zustand/immer", never]]>,
	{ name }: StoreOptions,
) => create<T>()(devtools(immer(initializer), { enabled: import.meta.env.DEV, name }));

export const StoreHelper = { createStore };
