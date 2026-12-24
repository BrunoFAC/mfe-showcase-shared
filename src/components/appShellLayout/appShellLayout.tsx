import { AppShell, Burger, Group } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import type { PropsWithChildren, ReactNode } from "react";
import { useTranslationShared } from "../../hooks";

export type AppShellLayoutProps = PropsWithChildren<{ header: ReactNode; navbar?: ReactNode }>;

const resources = { toggleMenu: "layout.toggleMenu" } as const;

/** Page shell: header, a navbar that collapses below `md` (§23) and the main area. */
export function AppShellLayout({ children, header, navbar }: AppShellLayoutProps) {
	const [isNavbarOpened, { toggle }] = useDisclosure();
	const { t } = useTranslationShared();

	return (
		<AppShell
			header={{ height: 60 }}
			navbar={
				navbar
					? { breakpoint: "md", collapsed: { mobile: !isNavbarOpened }, width: 280 }
					: undefined
			}
			padding="lg"
		>
			<AppShell.Header>
				<Group h="100%" px="md" wrap="nowrap">
					{navbar && (
						<Burger
							aria-label={t(resources.toggleMenu)}
							hiddenFrom="md"
							onClick={toggle}
							opened={isNavbarOpened}
							size="sm"
						/>
					)}
					{header}
				</Group>
			</AppShell.Header>
			{navbar && <AppShell.Navbar p="sm">{navbar}</AppShell.Navbar>}
			<AppShell.Main>{children}</AppShell.Main>
		</AppShell>
	);
}
