import { Suspense } from "react";
import { createBrowserRouter, Navigate, type RouteObject } from "react-router";
import { joinPaths, type RemoteBoundary } from "../navigation";
import type { AppScreen, ScreensRecord } from "../types";
import { StandaloneLayout } from "./standaloneLayout";

const ROOT_PATH = "/";
const ANY_PATH = "*";

/** Route objects of a standalone remote: its segments under the boundary; anything else → boundary. */
export const buildStandaloneRoutes = (
	boundary: RemoteBoundary,
	routes: ScreensRecord,
): RouteObject[] => [
	{
		children: [
			...Object.values(routes).map(
				({ Component, path }: AppScreen): RouteObject => ({
					element: (
						<Suspense fallback={null}>
							<Component />
						</Suspense>
					),
					path: joinPaths(boundary, path),
				}),
			),
			{ element: <Navigate replace to={boundary} />, path: ROOT_PATH },
			{ element: <Navigate replace to={boundary} />, path: ANY_PATH },
		],
		element: <StandaloneLayout />,
	},
];

export const buildStandaloneRouter = (boundary: RemoteBoundary, routes: ScreensRecord) =>
	createBrowserRouter(buildStandaloneRoutes(boundary, routes));
