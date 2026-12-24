import { useMemo } from "react";
import { useLoaderStore } from "../../store";

/** Opens and closes a named loader; open/close calls are counted, so they must be balanced. */
export const useLoader = (id: string) => {
	const open = useLoaderStore((store) => store.open);
	const close = useLoaderStore((store) => store.close);
	const isOpen = useLoaderStore((store) => (store.pending[id] ?? 0) > 0);

	return useMemo(
		() => ({ close: () => close(id), isOpen, open: () => open(id) }),
		[close, id, isOpen, open],
	);
};
