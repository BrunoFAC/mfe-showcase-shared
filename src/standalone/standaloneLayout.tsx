import { Outlet } from "react-router";
import { GlobalLoader } from "../components";
import { AppDrawers } from "../drawers";
import { AppModals } from "../modals";

/** Frame of a remote running on its own: global loader, modals and drawers mounts, the routed screen. */
export function StandaloneLayout() {
	return (
		<>
			<GlobalLoader />
			<AppModals />
			<AppDrawers />
			<Outlet />
		</>
	);
}
