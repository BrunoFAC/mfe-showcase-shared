import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { TestProviders } from "./testProviders";

/** Renders a component inside TestProviders. */
export const renderWithProviders = (ui: ReactElement) => render(ui, { wrapper: TestProviders });
