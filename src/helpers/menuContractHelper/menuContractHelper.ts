import { SUPPORTED_LANGUAGES } from "../../i18n";
import type { FederatedMenuBuilder, LateralMenuItem, MenuBuilderContext } from "../../types";
import { ROLES_BY_RANK } from "../roleHelper";

export type MenuContractOptions = {
	/** Absolute boundary every URL must live under ("/catalog"). */
	boundary: string;
	/** Remote name every identifier must be prefixed with ("catalog"). */
	remote: string;
};

const PATH_SEPARATOR = "/";
const IDENTIFIER_SEPARATOR = "-";

/** Every role × language combination the menu builders must handle. */
export const MENU_CONTRACT_CONTEXTS: MenuBuilderContext[] = ROLES_BY_RANK.flatMap((role) =>
	Object.values(SUPPORTED_LANGUAGES).map((language) => ({
		language,
		pathname: PATH_SEPARATOR,
		role,
	})),
);

const urlsOf = (item: LateralMenuItem) => [
	...(item.url ? [item.url] : []),
	...(item.subMenu?.blocks.flatMap((entry) => [entry.url, ...entry.relatedPaths]) ?? []),
];

const isUnder = (url: string, boundary: string) =>
	url === boundary || url.startsWith(`${boundary}${PATH_SEPARATOR}`);

/** Contract of a remote's menu builders (§24.3); returns the violations found (empty = valid). */
export const getMenuContractViolations = (
	builders: FederatedMenuBuilder[],
	{ boundary, remote }: MenuContractOptions,
): string[] => {
	const violations = MENU_CONTRACT_CONTEXTS.flatMap((context) => {
		const items = builders
			.filter((builder) => builder.match(context))
			.flatMap((builder) => builder.build(context).items.flatMap((section) => section.items));
		const identifiers = items.map((item) => item.identifier);

		return [
			...identifiers
				.filter((identifier, index) => identifiers.indexOf(identifier) !== index)
				.map((identifier) => `duplicate identifier "${identifier}"`),
			...identifiers
				.filter((identifier) => !identifier.startsWith(`${remote}${IDENTIFIER_SEPARATOR}`))
				.map((identifier) => `identifier "${identifier}" is not prefixed with "${remote}-"`),
			...items
				.flatMap(urlsOf)
				.filter((url) => !isUnder(url, boundary))
				.map((url) => `url "${url}" is outside "${boundary}"`),
		];
	});

	return [...new Set(violations)];
};
