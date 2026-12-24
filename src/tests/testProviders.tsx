import type { PropsWithChildren } from "react";
import { I18nextProvider } from "react-i18next";
import { API_NAMESPACE } from "../constants";
import { FetchProvider } from "../fetch";
import { i18nInstance } from "../i18n";
import { AppThemeProvider } from "../theme";

/** Absolute base URL for tests: Node's fetch cannot resolve relative URLs. */
export const TEST_API_BASE_URL = "http://localhost";

const TEST_FETCH_CONFIGS = {
	baseUrl: TEST_API_BASE_URL,
	cache: { cacheTime: 0, staleTime: 0 },
	retry: 0,
};

/** Providers every component test needs: theme (test env), i18n and a fresh fetch namespace. */
export function TestProviders({ children }: PropsWithChildren) {
	return (
		<AppThemeProvider env="test">
			<I18nextProvider i18n={i18nInstance}>
				<FetchProvider configs={TEST_FETCH_CONFIGS} handlers={{}} namespace={API_NAMESPACE}>
					{children}
				</FetchProvider>
			</I18nextProvider>
		</AppThemeProvider>
	);
}
