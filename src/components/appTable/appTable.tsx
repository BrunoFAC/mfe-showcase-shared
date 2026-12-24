import { Table, VisuallyHidden } from "@mantine/core";
import type { AppTableProps } from "./appTable.types";
import { AppTableStacked } from "./appTableStacked";
import { useIsCompactTable } from "./useIsCompactTable";

/** Data table; below the `sm` breakpoint it renders the rows as stacked cards (§23). */
export function AppTable<TRow>({ caption, columns, getRowKey, rows, testId }: AppTableProps<TRow>) {
	const isCompact = useIsCompactTable();

	if (isCompact) {
		return (
			<AppTableStacked caption={caption} columns={columns} getRowKey={getRowKey} rows={rows} />
		);
	}

	return (
		<Table.ScrollContainer minWidth={600}>
			<Table data-testid={testId} highlightOnHover striped>
				<Table.Caption>
					<VisuallyHidden>{caption}</VisuallyHidden>
				</Table.Caption>
				<Table.Thead>
					<Table.Tr>
						{columns.map((column) => (
							<Table.Th key={column.id} scope="col">
								{column.header}
							</Table.Th>
						))}
					</Table.Tr>
				</Table.Thead>
				<Table.Tbody>
					{rows.map((row) => (
						<Table.Tr key={getRowKey(row)}>
							{columns.map((column) => (
								<Table.Td key={column.id}>{column.render(row)}</Table.Td>
							))}
						</Table.Tr>
					))}
				</Table.Tbody>
			</Table>
		</Table.ScrollContainer>
	);
}
