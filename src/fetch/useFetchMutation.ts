import { useMutation } from "@tanstack/react-query";
import { executeRequest } from "./executeRequest";
import type { UseFetchMutationInput } from "./fetch.types";
import type { FetchError } from "./fetchError";

/** TanStack useMutation bound to a fetch namespace. */
export const useFetchMutation = <TInput, TOutput>({
	key,
	method,
	namespace,
	onError,
	path,
	showLoading,
}: UseFetchMutationInput) =>
	useMutation<TOutput, FetchError, TInput>({
		meta: { onError },
		mutationFn: (data) =>
			executeRequest<TInput, TOutput>({ data, method, namespace, path, showLoading }),
		mutationKey: [key],
	});
