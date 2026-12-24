import { Stack, Text } from "@mantine/core";
import { useTranslationShared } from "../../hooks";
import type { LateralMenuProps } from "./lateralMenu.types";
import { LateralMenuItems } from "./lateralMenuItems.block";

const resources = { label: "lateralMenu.label" } as const;
const KEY_SEPARATOR = "|";

/** Lateral menu composed by the host from every remote's builders (§13). */
export function LateralMenu({ config, onNavigate, pathname }: LateralMenuProps) {
	const { t } = useTranslationShared();

	return (
		<nav aria-label={t(resources.label)}>
			<Stack gap="md">
				{config.items.map((section) => (
					<Stack
						gap={4}
						key={section.block ?? section.items.map((item) => item.identifier).join(KEY_SEPARATOR)}
					>
						{section.block && (
							<Text c="dimmed" fw={700} px="sm" size="xs" tt="uppercase">
								{section.block}
							</Text>
						)}
						<LateralMenuItems items={section.items} onNavigate={onNavigate} pathname={pathname} />
					</Stack>
				))}
			</Stack>
		</nav>
	);
}
