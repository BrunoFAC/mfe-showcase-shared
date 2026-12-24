import { Button, Menu } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import { Fragment, type ReactNode } from "react";

export type AppMenuItem = {
	id: string;
	isSelected?: boolean;
	label: string;
	onClick: () => void;
};

export type AppMenuSection = { id: string; items: AppMenuItem[]; label?: string };

export type AppMenuProps = { sections: AppMenuSection[]; trigger: ReactNode };

const CHECK_ICON_SIZE = 14;
const SELECTED = "true";

/** Dropdown menu opened by a button; selected items show a check and aria-current. */
export function AppMenu({ sections, trigger }: AppMenuProps) {
	return (
		<Menu position="bottom-end" shadow="md" width={240}>
			<Menu.Target>
				<Button color="gray" variant="subtle">
					{trigger}
				</Button>
			</Menu.Target>
			<Menu.Dropdown>
				{sections.map((section, sectionIndex) => (
					<Fragment key={section.id}>
						{sectionIndex > 0 && <Menu.Divider />}
						{section.label && <Menu.Label>{section.label}</Menu.Label>}
						{section.items.map((item) => (
							<Menu.Item
								aria-current={item.isSelected ? SELECTED : undefined}
								key={item.id}
								leftSection={item.isSelected ? <IconCheck size={CHECK_ICON_SIZE} /> : undefined}
								onClick={item.onClick}
							>
								{item.label}
							</Menu.Item>
						))}
					</Fragment>
				))}
			</Menu.Dropdown>
		</Menu>
	);
}
