import { useMemo } from "react";
import { useDrawerStore } from "../../store";

/** Opens and closes the page drawer from anywhere. The returned object is stable. */
export const useDrawer = () => {
	const open = useDrawerStore((store) => store.open);
	const close = useDrawerStore((store) => store.close);

	return useMemo(() => ({ close, open }), [close, open]);
};
