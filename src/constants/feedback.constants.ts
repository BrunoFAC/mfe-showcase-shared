export const FEEDBACK_STATUS = {
	error: "error",
	info: "info",
	success: "success",
	warning: "warning",
} as const;

export type FeedbackStatus = (typeof FEEDBACK_STATUS)[keyof typeof FEEDBACK_STATUS];
