import { Card, Skeleton, Stack, Table } from "@mantine/core";
import { STACKED_LABEL_WIDTH, STACKED_ROW_HEIGHT } from "./appTable.constants";
import { useIsCompactTable } from "./useIsCompactTable";

export type AppTableSkeletonProps = {
	/** Number of columns of the table it stands in for (one line per column in each card). */
	columnCount: number;
	/** Placeholder rows (cards on small screens). */
	rowCount?: number;
};

const DEFAULT_ROW_COUNT = 3;
const HEADER_ROWS = 1;
const TABLE_ROW_HEIGHT = 36;
const LINE_HEIGHT = 10;
const LABEL_LINE_WIDTH = "60%";
const VALUE_LINE_WIDTH = "50%";
const ROW_KEY = "row";
const CARD_KEY = "card";

const toKeys = (prefix: string, count: number) =>
	Array.from({ length: count }, (_, position) => `${prefix}-${position}`);

/** Loading placeholder shaped like AppTable: table rows on wide screens, stacked cards below `sm`. */
export function AppTableSkeleton({
	columnCount,
	rowCount = DEFAULT_ROW_COUNT,
}: AppTableSkeletonProps) {
	const isCompact = useIsCompactTable();

	if (!isCompact) {
		return (
			<Stack gap="sm">
				{toKeys(ROW_KEY, rowCount + HEADER_ROWS).map((key) => (
					<Skeleton height={TABLE_ROW_HEIGHT} key={key} />
				))}
			</Stack>
		);
	}

	return (
		<Stack gap="sm">
			{toKeys(CARD_KEY, rowCount).map((cardKey) => (
				<Card key={cardKey} padding={0} withBorder>
					<Table layout="fixed" variant="vertical" verticalSpacing="xs">
						<Table.Tbody>
							{toKeys(cardKey, columnCount).map((key) => (
								<Table.Tr h={STACKED_ROW_HEIGHT} key={key}>
									<Table.Th scope="row" w={STACKED_LABEL_WIDTH}>
										<Skeleton height={LINE_HEIGHT} width={LABEL_LINE_WIDTH} />
									</Table.Th>
									<Table.Td>
										<Skeleton height={LINE_HEIGHT} ml="auto" width={VALUE_LINE_WIDTH} />
									</Table.Td>
								</Table.Tr>
							))}
						</Table.Tbody>
					</Table>
				</Card>
			))}
		</Stack>
	);
}
