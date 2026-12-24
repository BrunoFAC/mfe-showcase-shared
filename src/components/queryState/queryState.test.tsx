import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "../../tests";
import { QueryState } from "./queryState";

const query = (overrides: Partial<{ isError: boolean; isLoading: boolean }> = {}) => ({
	isError: false,
	isLoading: false,
	refetch: vi.fn(),
	...overrides,
});

describe("QueryState", () => {
	it("shows the loading status while the query loads", () => {
		renderWithProviders(<QueryState query={query({ isLoading: true })}>content</QueryState>);
		expect(screen.getByRole("status", { name: "A carregar…" })).toBeInTheDocument();
		expect(screen.queryByText("content")).not.toBeInTheDocument();
	});

	it("shows the given skeleton inside the loading status", () => {
		renderWithProviders(
			<QueryState query={query({ isLoading: true })} skeleton={<p>card skeleton</p>}>
				content
			</QueryState>,
		);
		const status = screen.getByRole("status", { name: "A carregar…" });
		expect(within(status).getByText("card skeleton")).toBeInTheDocument();
	});

	it("shows the error with a retry that refetches", async () => {
		const failed = query({ isError: true });
		renderWithProviders(<QueryState query={failed}>content</QueryState>);

		await userEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));

		expect(screen.getByText("Não foi possível carregar os dados")).toBeInTheDocument();
		expect(failed.refetch).toHaveBeenCalledTimes(1);
	});

	it("shows the custom empty title, or the default one", () => {
		const { rerender } = renderWithProviders(
			<QueryState emptyTitle="No products" isEmpty query={query()}>
				content
			</QueryState>,
		);
		expect(screen.getByText("No products")).toBeInTheDocument();

		rerender(
			<QueryState isEmpty query={query()}>
				content
			</QueryState>,
		);
		expect(screen.getByText("Sem resultados")).toBeInTheDocument();
	});

	it("renders the content otherwise", () => {
		renderWithProviders(<QueryState query={query()}>content</QueryState>);
		expect(screen.getByText("content")).toBeInTheDocument();
	});
});
