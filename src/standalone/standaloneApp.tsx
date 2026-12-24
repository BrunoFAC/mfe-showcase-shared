import { Notifications } from "@mantine/notifications";
import { I18nextProvider } from "react-i18next";
import { RouterProvider, type RouterProviderProps } from "react-router";
import { API_NAMESPACE } from "../constants";
import { type FetchConfigs, type FetchHandlers, FetchProvider, prepareApiRequest } from "../fetch";
import { i18nInstance } from "../i18n";
import { useSessionStore } from "../store";
import { AppThemeProvider } from "../theme";

export type StandaloneAppProps = Pick<RouterProviderProps, "router">;

const SAME_ORIGIN_API_URL = "";
const NO_CACHE_SECONDS = 0;

const STANDALONE_FETCH_CONFIGS: FetchConfigs = {
	baseUrl: SAME_ORIGIN_API_URL,
	cache: { cacheTime: NO_CACHE_SECONDS, staleTime: NO_CACHE_SECONDS },
};

const STANDALONE_FETCH_HANDLERS: FetchHandlers = {
	onRequestPrepare: (parts) => {
		const { language, token } = useSessionStore.getState();
		return prepareApiRequest(parts, { language, token });
	},
};

/** Providers of a remote running on its own (§12.6): theme, toasts, i18n, the API namespace, the router. */
export function StandaloneApp({ router }: StandaloneAppProps) {
	return (
		<AppThemeProvider>
			<Notifications />
			<I18nextProvider i18n={i18nInstance}>
				<FetchProvider
					configs={STANDALONE_FETCH_CONFIGS}
					handlers={STANDALONE_FETCH_HANDLERS}
					namespace={API_NAMESPACE}
				>
					<RouterProvider router={router} />
				</FetchProvider>
			</I18nextProvider>
		</AppThemeProvider>
	);
}
