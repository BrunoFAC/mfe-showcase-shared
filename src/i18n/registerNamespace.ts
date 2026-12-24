import { type NamespaceResources, SUPPORTED_LANGUAGES } from "./i18n.constants";
import { i18nInstance } from "./i18nInstance";

/** Adds (or refreshes) an app's translations as its own namespace in the shared instance. */
export const registerNamespace = (namespace: string, resources: NamespaceResources) => {
	for (const language of Object.values(SUPPORTED_LANGUAGES)) {
		i18nInstance.addResourceBundle(language, namespace, resources[language], true, true);
	}
};
