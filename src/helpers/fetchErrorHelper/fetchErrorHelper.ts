import { z } from "zod";
import { HTTP_STATUS } from "../../constants";
import type { FetchError } from "../../fetch";

const errorBodySchema = z.object({
	metadata: z.object({
		correlationId: z.string(),
		errors: z.array(z.object({ code: z.string(), message: z.string() })).optional(),
	}),
});

export type ErrorDetails = { code?: string; correlationId?: string; message?: string };

/** Minimal translate signature, so any i18next `t` (or a test double) can be passed. */
export type Translate = (key: string, options?: Record<string, string>) => string;

const resources = {
	code: "toasts.error.code",
	correlationId: "toasts.error.correlationId",
	title: "toasts.error.title",
} as const;

const DETAILS_SEPARATOR = " · ";

/** Reads the service error envelope; anything malformed yields no details. */
export const getErrorDetails = (body: unknown): ErrorDetails => {
	const parsed = errorBodySchema.safeParse(body);
	if (!parsed.success) return {};
	const [firstError] = parsed.data.metadata.errors ?? [];
	return {
		code: firstError?.code,
		correlationId: parsed.data.metadata.correlationId,
		message: firstError?.message,
	};
};

/** 401s are handled by the session layer, so they never show the generic toast. */
export const shouldShowErrorToast = (error: FetchError) =>
	error.status !== HTTP_STATUS.unauthorized;

const hasStatus = (error: unknown, status: number) =>
	typeof error === "object" && error !== null && "status" in error && error.status === status;

/** 404: the resource does not exist or is not the user's; screens show the not-found state, no toast. */
export const isNotFoundError = (error: unknown) => hasStatus(error, HTTP_STATUS.notFound);

/** 403: the role may not do this; screens redirect home, no toast. */
export const isForbiddenError = (error: unknown) => hasStatus(error, HTTP_STATUS.forbidden);

/** Toast content: the service message as title, error code and correlation id as description. */
export const getErrorToastContent = (body: unknown, t: Translate) => {
	const { code, correlationId, message } = getErrorDetails(body);
	const details = [
		code ? t(resources.code, { code }) : undefined,
		correlationId ? t(resources.correlationId, { correlationId }) : undefined,
	].filter((part): part is string => Boolean(part));

	return {
		message: details.length > 0 ? details.join(DETAILS_SEPARATOR) : undefined,
		title: message ?? t(resources.title),
	};
};
