import type { RequestHandler } from "msw";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ROOT_ELEMENT_ID } from "../constants";
import { resolveInitialLanguage } from "../i18n";
import { createMockWorker, EMPLOYEE_FIXTURE, sharedHandlers } from "../mocks";
import { type RemoteBoundary, RemoteRegistry } from "../navigation";
import { encodeSessionToken, ROLES, type Role, useRemoteStore, useSessionStore } from "../store";
import { applyStoredColorScheme } from "../theme";
import type { ScreensRecord } from "../types";
import { buildStandaloneRouter } from "./standalone.router";
import { StandaloneApp } from "./standaloneApp";

export type StandaloneRemoteOptions = {
	boundary: RemoteBoundary;
	handlers: RequestHandler[];
	role?: Role;
	routes: ScreensRecord;
};

// DECISION: standalone mode signs in the mock employee with a fixed role (operator by default)
// instead of RetrieveEmployeeData + role selection; the composed app (host) remains the reference for
// session behavior.
/** Mounts a feature remote on its own page: fake session, MSW with shared + remote handlers, router. */
export const mountStandaloneRemote = async ({
	boundary,
	handlers,
	role = ROLES.operator,
	routes,
}: StandaloneRemoteOptions) => {
	const container = document.getElementById(ROOT_ELEMENT_ID);
	if (!container) return;
	applyStoredColorScheme();

	const session = useSessionStore.getState();
	session.setLanguage(resolveInitialLanguage());
	session.setSession({
		activeRole: role,
		employeeId: EMPLOYEE_FIXTURE.id,
		roles: [role],
		token: encodeSessionToken({ employeeId: EMPLOYEE_FIXTURE.id, role }),
		user: { name: EMPLOYEE_FIXTURE.name },
	});
	useRemoteStore.setState({
		loaded: { ...useRemoteStore.getState().loaded, [RemoteRegistry[boundary].name]: true },
	});

	await createMockWorker([...sharedHandlers, ...handlers]).start();

	createRoot(container).render(
		<StrictMode>
			<StandaloneApp router={buildStandaloneRouter(boundary, routes)} />
		</StrictMode>,
	);
};
