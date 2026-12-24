import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FetchError } from "../../fetch";
import { LOCATION_TEST_ID, renderScreen } from "../../tests";
import { ResourceGuard } from "./resourceGuard";

const CONTENT = "Resource content";

describe("ResourceGuard", () => {
	it("renders the screen for a valid id without a resource error", () => {
		renderScreen(
			<ResourceGuard error={null} isValidId>
				<p>{CONTENT}</p>
			</ResourceGuard>,
		);
		expect(screen.getByText(CONTENT)).toBeInTheDocument();
	});

	it.each([
		["an invalid id", null, false],
		["a 404", new FetchError(404, {}), true],
	])("renders the not-found state for %s", (_, error, isValidId) => {
		renderScreen(
			<ResourceGuard error={error} isValidId={isValidId}>
				<p>{CONTENT}</p>
			</ResourceGuard>,
		);
		expect(screen.getByTestId("not-found")).toBeInTheDocument();
		expect(screen.queryByText(CONTENT)).not.toBeInTheDocument();
	});

	it("redirects home on a 403", async () => {
		renderScreen(
			<ResourceGuard error={new FetchError(403, {})} isValidId>
				<p>{CONTENT}</p>
			</ResourceGuard>,
			{ path: "/catalog/product-edit?productId=1" },
		);
		await waitFor(() => expect(screen.getByTestId(LOCATION_TEST_ID).textContent).toBe("/"));
		expect(screen.queryByText(CONTENT)).not.toBeInTheDocument();
	});
});
