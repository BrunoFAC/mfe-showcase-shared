import { NavLink } from "@mantine/core";
import type { MouseEvent } from "react";
import type { LateralMenuItem } from "../../types";
import { isEntryActive, isItemActive } from "./lateralMenu.utils";

export type LateralMenuItemsProps = {
	items: LateralMenuItem[];
	onNavigate: (url: string) => void;
	pathname: string;
};

const ICON_SIZE = 18;
const ACTIVE_PAGE = "page";

/** Items of one menu section; entries are real links (href) handled by client navigation. */
export function LateralMenuItems({ items, onNavigate, pathname }: LateralMenuItemsProps) {
	const toClickHandler = (url: string) => (event: MouseEvent<HTMLAnchorElement>) => {
		event.preventDefault();
		onNavigate(url);
	};

	return (
		<>
			{items.map((item) => {
				const Icon = item.icon;
				const isActive = isItemActive(item, pathname);

				if (!item.subMenu) {
					return (
						<NavLink
							active={isActive}
							aria-current={isActive ? ACTIVE_PAGE : undefined}
							component="a"
							href={item.url}
							key={item.identifier}
							label={item.text}
							leftSection={<Icon size={ICON_SIZE} />}
							onClick={item.url ? toClickHandler(item.url) : undefined}
						/>
					);
				}

				return (
					<NavLink
						active={isActive}
						defaultOpened
						key={item.identifier}
						label={item.text}
						leftSection={<Icon size={ICON_SIZE} />}
					>
						{item.subMenu.blocks.map((entry) => {
							const isEntryCurrent = isEntryActive(pathname, entry.url, entry.relatedPaths);
							return (
								<NavLink
									active={isEntryCurrent}
									aria-current={isEntryCurrent ? ACTIVE_PAGE : undefined}
									component="a"
									href={entry.url}
									key={entry.url}
									label={entry.text}
									onClick={toClickHandler(entry.url)}
								/>
							);
						})}
					</NavLink>
				);
			})}
		</>
	);
}
