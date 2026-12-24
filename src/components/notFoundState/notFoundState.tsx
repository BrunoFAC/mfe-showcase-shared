import { useNavigate } from "react-router";
import { useTranslationShared } from "../../hooks";
import { Paths } from "../../navigation";
import { AppButton } from "../appButton";
import { AppEmptyState } from "../appEmptyState";

/** Test id of the not-found state (host 404 screen and remote resources alike). */
export const NOT_FOUND_TEST_ID = "not-found";

const resources = {
	description: "notFound.description",
	home: "notFound.home",
	title: "notFound.title",
} as const;

/**
 * 404 state (§12.5): an unknown URL, or a resource that does not exist or is not the user's. The same
 * text for both, so a screen never reveals whether a resource exists.
 */
export function NotFoundState() {
	const { t } = useTranslationShared();
	const navigate = useNavigate();

	return (
		<AppEmptyState
			action={<AppButton onClick={() => navigate(Paths.home)}>{t(resources.home)}</AppButton>}
			description={t(resources.description)}
			testId={NOT_FOUND_TEST_ID}
			title={t(resources.title)}
		/>
	);
}
