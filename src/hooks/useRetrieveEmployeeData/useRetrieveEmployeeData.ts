import { API_NAMESPACE } from "../../constants";
import { toRpcPath, useFetchQuery } from "../../fetch";
import { SHARED_OPERATIONS } from "../../mocks/shared.operations";
import type { EmployeeDataDto, ResponseMessage } from "../../types";

export const RETRIEVE_EMPLOYEE_DATA_QUERY_KEY = "retrieveEmployeeData";

/** The signed-in employee (name and roles); fetched once per session, errors handled by the session gate. */
export const useRetrieveEmployeeData = () =>
	useFetchQuery<undefined, ResponseMessage<EmployeeDataDto>>({
		key: RETRIEVE_EMPLOYEE_DATA_QUERY_KEY,
		method: "POST",
		namespace: API_NAMESPACE,
		onError: () => false,
		options: { staleTime: Number.POSITIVE_INFINITY },
		path: toRpcPath(SHARED_OPERATIONS.retrieveEmployeeData),
	});
