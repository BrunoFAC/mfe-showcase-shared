import { Center, Loader, type LoaderProps } from "@mantine/core";
import { useTranslationShared } from "../../hooks";

export type AppLoaderProps = { size?: LoaderProps["size"]; testId?: string };

const resources = { loading: "general.loading" } as const;

/** Centered spinner announced as a status. */
export function AppLoader({ size = "md", testId }: AppLoaderProps) {
	const { t } = useTranslationShared();

	return (
		<Center aria-label={t(resources.loading)} data-testid={testId} p="xl" role="status">
			<Loader size={size} />
		</Center>
	);
}
