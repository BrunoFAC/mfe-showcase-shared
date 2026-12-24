export const ModuleBoundary = {
	catalog: "/catalog",
	orders: "/orders",
} as const;

export type ModuleBoundaryValue = (typeof ModuleBoundary)[keyof typeof ModuleBoundary];

/** Absolute paths owned by the host, plus the remote boundaries. */
export const Paths = {
	home: "/",
	notFound: "/not-found",
	screenError: "/screen-error",
	selectRole: "/select-role",
	catalog: ModuleBoundary.catalog,
	orders: ModuleBoundary.orders,
} as const;

/** Single source of truth: which remote owns each URL prefix. */
export const RemoteRegistry = {
	[ModuleBoundary.catalog]: { name: "catalog" },
	[ModuleBoundary.orders]: { name: "orders" },
} as const;

export type RemoteBoundary = keyof typeof RemoteRegistry;
export type RemoteName = (typeof RemoteRegistry)[RemoteBoundary]["name"];
