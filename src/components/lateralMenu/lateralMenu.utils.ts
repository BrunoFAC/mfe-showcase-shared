import type { LateralMenuItem } from "../../types";

/** An entry is active on its own URL or on any of its related paths. */
export const isEntryActive = (
	pathname: string,
	url?: string,
	relatedPaths: readonly string[] = [],
) => pathname === url || relatedPaths.includes(pathname);

/** An item is active when it, or any entry of its sub-menu, is active. */
export const isItemActive = (item: LateralMenuItem, pathname: string) =>
	isEntryActive(pathname, item.url) ||
	(item.subMenu?.blocks.some((entry) => isEntryActive(pathname, entry.url, entry.relatedPaths)) ??
		false);
