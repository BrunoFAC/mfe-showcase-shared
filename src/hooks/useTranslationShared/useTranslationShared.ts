import { useTranslation } from "react-i18next";
import { SHARED_NAMESPACE } from "../../i18n";

/** Translation hook bound to the shared namespace. */
export const useTranslationShared = () => useTranslation(SHARED_NAMESPACE);
