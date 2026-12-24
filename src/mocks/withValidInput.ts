import type { z } from "zod";
import { mockValidationError } from "./mockResponse";

/** Parses an RPC input with zod: the resolver receives typed data, invalid input answers 400. */
export const withValidInput = <TSchema extends z.ZodType>(
	schema: TSchema,
	data: unknown,
	resolve: (input: z.output<TSchema>) => Response | Promise<Response>,
) => {
	const parsed = schema.safeParse(data);
	return parsed.success ? resolve(parsed.data) : mockValidationError(parsed.error);
};
