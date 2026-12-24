import { Card, Stack, Table, VisuallyHidden } from "@mantine/core";
import { STACKED_LABEL_WIDTH, STACKED_ROW_HEIGHT } from "./appTable.constants";
import type { AppTableProps } from "./appTable.types";

/**
 * Small-screen rendering of AppTable: one card per row, its label/value pairs in a vertical table, so
 * every pair has the same height and the values (text, tags, buttons) line up on the right.
 */
export function AppTableStacked<TRow>({ caption, columns, getRowKey, rows }: AppTableProps<TRow>) {
	return (
		<Stack gap="sm">
			<VisuallyHidden>{caption}</VisuallyHidden>
			{rows.map((row) => (
				<Card key={getRowKey(row)} padding={0} withBorder>
					<Table layout="fixed" variant="vertical" verticalSpacing="xs">
						<Table.Tbody>
							{columns.map((column) => (
								<Table.Tr h={STACKED_ROW_HEIGHT} key={column.id}>
									<Table.Th c="dimmed" fw={400} fz="sm" scope="row" w={STACKED_LABEL_WIDTH}>
										{column.header}
									</Table.Th>
									<Table.Td ta="right">{column.render(row)}</Table.Td>
								</Table.Tr>
							))}
						</Table.Tbody>
					</Table>
				</Card>
			))}
		</Stack>
	);
}
