import { LoadingOverlay } from "@mantine/core";
import { useLoader } from "../../hooks";
import { GLOBAL_LOADER_ID } from "../../store";

/** Full-page overlay shown while a request with showLoading = true is running. */
export function GlobalLoader() {
	const { isOpen } = useLoader(GLOBAL_LOADER_ID);

	return <LoadingOverlay overlayProps={{ blur: 2 }} pos="fixed" visible={isOpen} zIndex={1000} />;
}
