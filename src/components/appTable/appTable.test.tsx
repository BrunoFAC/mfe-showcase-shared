import { screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { renderWithProviders } from "../../tests";
import { AppTable } from "./appTable";
import type { AppTableColumn } from "./appTable.types";
import { AppTableSkeleton } from "./appTableSkeleton";
import { AppTableStacked } from "./appTableStacked";

type Row = { id: number; name: string };

const COLUMNS: AppTableColumn<Row>[] = [
	{ header: "Id", id: "id", render: (row) => row.id },
	{ header: "Name", id: "name", render: (row) => row.name },
];

const ROWS: Row[] = [
	{ id: 1, name: "Keyboard" },
	{ id: 2, name: "Mouse" },
];

describe("AppTable", () => {
	it("renders a captioned table with one row per item", () => {
		renderWithProviders(
			<AppTable caption="Products" columns={COLUMNS} getRowKey={(row) => row.id} rows={ROWS} />,
		);

		const table = screen.getByRole("table", { name: "Products" });
		expect(
			within(table)
				.getAllByRole("columnheader")
				.map((cell) => cell.textContent),
		).toEqual(["Id", "Name"]);
		expect(within(table).getByRole("cell", { name: "Mouse" })).toBeInTheDocument();
		expect(within(table).getAllByRole("row")).toHaveLength(ROWS.length + 1);
	});
});

const noop = () => undefined;
const ORIGINAL_MATCH_MEDIA = window.matchMedia;

/** matchMedia that reports every query as matching: the compact (below `sm`) layout. */
const matchCompact = (query: string): MediaQueryList => ({
	addEventListener: noop,
	addListener: noop,
	dispatchEvent: () => false,
	matches: true,
	media: query,
	onchange: null,
	removeEventListener: noop,
	removeListener: noop,
});

const useMatchMedia = (matchMedia: (query: string) => MediaQueryList) =>
	Object.defineProperty(window, "matchMedia", { configurable: true, value: matchMedia });

describe("AppTableStacked", () => {
	it("stacks each row as a card of aligned label/value pairs", () => {
		renderWithProviders(
			<AppTableStacked
				caption="Products"
				columns={COLUMNS}
				getRowKey={(row) => row.id}
				rows={ROWS}
			/>,
		);

		const cards = screen.getAllByRole("table");
		expect(cards).toHaveLength(ROWS.length);
		expect(
			cards.map((card) =>
				within(card)
					.getAllByRole("rowheader")
					.map((cell) => cell.textContent),
			),
		).toEqual([
			["Id", "Name"],
			["Id", "Name"],
		]);
		expect(screen.getByRole("cell", { name: "Mouse" })).toBeInTheDocument();
	});
});

describe("AppTableSkeleton", () => {
	afterEach(() => {
		useMatchMedia(ORIGINAL_MATCH_MEDIA);
	});

	it("shows table-like bars on wide screens", () => {
		renderWithProviders(<AppTableSkeleton columnCount={3} rowCount={2} />);
		expect(screen.queryByRole("table")).not.toBeInTheDocument();
	});

	it("shows one card per row, with one line per column, below sm", async () => {
		useMatchMedia(matchCompact);
		renderWithProviders(<AppTableSkeleton columnCount={3} rowCount={2} />);

		const cards = await screen.findAllByRole("table");
		expect(cards.map((card) => within(card).getAllByRole("row").length)).toEqual([3, 3]);
	});
});
