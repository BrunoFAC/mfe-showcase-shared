import { ActionIcon, type MantineColorScheme, Menu, useMantineColorScheme } from "@mantine/core";
import { useTranslationShared } from "../../hooks";
import { IconCheck, IconDeviceDesktop, IconMoon, IconSun } from "../../icons";
import { COLOR_SCHEMES } from "../../theme/colorScheme";

const ICON_SIZE = 18;
const CHECK_ICON_SIZE = 14;
const SELECTED = "true";

const resources = {
	auto: "colorScheme.auto",
	dark: "colorScheme.dark",
	label: "colorScheme.label",
	light: "colorScheme.light",
} as const;

const SCHEME_ICONS = {
	auto: IconDeviceDesktop,
	dark: IconMoon,
	light: IconSun,
} satisfies Record<MantineColorScheme, typeof IconSun>;

const OPTIONS: readonly MantineColorScheme[] = [
	COLOR_SCHEMES.light,
	COLOR_SCHEMES.dark,
	COLOR_SCHEMES.auto,
];

/** Theme menu (ADR-018): an icon of the current scheme opening Light / Dark / System. */
export function AppColorSchemeMenu() {
	const { t } = useTranslationShared();
	const { colorScheme, setColorScheme } = useMantineColorScheme();
	const CurrentIcon = SCHEME_ICONS[colorScheme];

	return (
		<Menu position="bottom-end" shadow="md">
			<Menu.Target>
				<ActionIcon aria-label={t(resources.label)} color="gray" size="lg" variant="subtle">
					<CurrentIcon size={ICON_SIZE} />
				</ActionIcon>
			</Menu.Target>
			<Menu.Dropdown>
				<Menu.Label>{t(resources.label)}</Menu.Label>
				{OPTIONS.map((scheme) => {
					const OptionIcon = SCHEME_ICONS[scheme];
					const isSelected = scheme === colorScheme;
					return (
						<Menu.Item
							aria-current={isSelected ? SELECTED : undefined}
							key={scheme}
							leftSection={<OptionIcon size={ICON_SIZE} />}
							onClick={() => setColorScheme(scheme)}
							rightSection={isSelected ? <IconCheck size={CHECK_ICON_SIZE} /> : undefined}
						>
							{t(resources[scheme])}
						</Menu.Item>
					);
				})}
			</Menu.Dropdown>
		</Menu>
	);
}
