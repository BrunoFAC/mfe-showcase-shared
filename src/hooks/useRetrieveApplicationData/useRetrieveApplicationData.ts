import { API_NAMESPACE, REFERENCE_DATA_STALE_TIME_MS } from "../../constants";
import { toRpcPath, useFetchQuery } from "../../fetch";
import { SHARED_OPERATIONS } from "../../mocks/shared.operations";
import type { ApplicationDataDto, ResponseMessage } from "../../types";

export const RETRIEVE_APPLICATION_DATA_QUERY_KEY = "retrieveApplicationData";

/** Reference data of the platform: categories, order statuses and roles. */
export const useRetrieveApplicationData = () =>
	useFetchQuery<undefined, ResponseMessage<ApplicationDataDto>>({
		key: RETRIEVE_APPLICATION_DATA_QUERY_KEY,
		method: "POST",
		namespace: API_NAMESPACE,
		onError: () => true,
		options: { staleTime: REFERENCE_DATA_STALE_TIME_MS },
		path: toRpcPath(SHARED_OPERATIONS.retrieveApplicationData),
	});
