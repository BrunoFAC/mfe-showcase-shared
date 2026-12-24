import { useDrawerStore } from "../store";
import { GenericDrawer } from "./genericDrawer";

/** Renders the open drawer; mounted once by the host's RootLayout. */
export function AppDrawers() {
	const drawer = useDrawerStore((store) => store.drawer);
	const close = useDrawerStore((store) => store.close);

	if (!drawer) return null;

	return (
		<GenericDrawer
			footer={drawer.renderFooter?.()}
			onClose={close}
			opened
			size={drawer.size}
			title={drawer.title}
		>
			{drawer.renderContent()}
		</GenericDrawer>
	);
}
