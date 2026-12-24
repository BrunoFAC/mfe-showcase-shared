import { useCallback, useEffect, useId, useRef } from "react";
import { NavigationHelper } from "../../navigation";
import { useModal } from "../useModal";
import { useTranslationShared } from "../useTranslationShared";

const resources = {
	leave: "modals.unsavedChanges.leave",
	message: "modals.unsavedChanges.message",
	stay: "modals.unsavedChanges.stay",
	title: "modals.unsavedChanges.title",
} as const;

/**
 * While the form is dirty, navigation (useNavigation, version-check reload) asks for confirmation.
 * runWithoutGuard lets the form's own save-and-navigate pass without asking.
 */
export const useUnsavedChangesGuard = (isDirty: boolean) => {
	const { confirm } = useModal();
	const { t } = useTranslationShared();
	const id = useId();
	const isBypassedRef = useRef(false);

	useEffect(() => {
		if (!isDirty) return;
		NavigationHelper.registerMiddleware(
			id,
			() =>
				isBypassedRef.current ||
				confirm({
					cancelLabel: t(resources.stay),
					confirmLabel: t(resources.leave),
					isDanger: true,
					message: t(resources.message),
					title: t(resources.title),
				}),
		);
		return () => NavigationHelper.unregisterMiddleware(id);
	}, [confirm, id, isDirty, t]);

	const runWithoutGuard = useCallback(async (action: () => Promise<void>) => {
		isBypassedRef.current = true;
		try {
			await action();
		} finally {
			isBypassedRef.current = false;
		}
	}, []);

	return { runWithoutGuard };
};
