import { useMantineTheme } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

/** True below the `sm` breakpoint, where AppTable (and its skeleton) renders stacked cards (§23). */
export const useIsCompactTable = () => {
	const theme = useMantineTheme();
	return useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);
};
