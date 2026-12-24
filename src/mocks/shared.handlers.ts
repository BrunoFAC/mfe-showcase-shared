import { toAppLanguage } from "../i18n";
import type { ApplicationDataDto } from "../types";
import { mockResponse, rpcHandler } from "./mockResponse";
import {
	CATEGORY_FIXTURES,
	EMPLOYEE_FIXTURE,
	ORDER_STATUS_FIXTURES,
	ROLE_FIXTURES,
} from "./shared.fixtures";
import { SHARED_OPERATIONS } from "./shared.operations";

const toApplicationData = (languageCode?: string): ApplicationDataDto => {
	const language = toAppLanguage(languageCode);
	return {
		categories: CATEGORY_FIXTURES.map(({ id, name }) => ({ id, name: name[language] })),
		orderStatuses: ORDER_STATUS_FIXTURES,
		roles: ROLE_FIXTURES,
	};
};

/** Mock handlers of the operations owned by the shared remote (session and reference data). */
export const sharedHandlers = [
	rpcHandler(SHARED_OPERATIONS.retrieveApplicationData, ({ languageCode }) =>
		mockResponse(toApplicationData(languageCode)),
	),
	rpcHandler(SHARED_OPERATIONS.retrieveEmployeeData, () => mockResponse(EMPLOYEE_FIXTURE)),
];
