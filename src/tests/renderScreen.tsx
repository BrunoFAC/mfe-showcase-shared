import type { ReactElement } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { AppModals } from "../modals";
import { ROLES, type Role, useRemoteStore, useSessionStore } from "../store";
import { LocationDisplay } from "./locationDisplay";
import { renderWithProviders } from "./renderWithProviders";

export type RenderScreenOptions = {
	/** Initial URL (pathname + search). */
	path?: string;
	role?: Role;
};

const ANY_PATH = "*";
const ROOT_PATH = "/";
const TEST_USER = { name: "Ana Silva" };
const TEST_TOKEN = "fake-token";

/**
 * Renders a remote screen as the host would: active role, every remote loaded, a router at `path`,
 * the modals mount and a LocationDisplay to assert navigation.
 */
export const renderScreen = (
	ui: ReactElement,
	{ path = ROOT_PATH, role = ROLES.operator }: RenderScreenOptions = {},
) => {
	useSessionStore.setState({ activeRole: role, roles: [role], token: TEST_TOKEN, user: TEST_USER });
	useRemoteStore.setState({ loaded: { catalog: true, orders: true } });

	const router = createMemoryRouter(
		[
			{
				element: (
					<>
						{ui}
						<LocationDisplay />
						<AppModals />
					</>
				),
				path: ANY_PATH,
			},
		],
		{ initialEntries: [path] },
	);

	return { router, ...renderWithProviders(<RouterProvider router={router} />) };
};
