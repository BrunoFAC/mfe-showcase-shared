import { notifications } from "@mantine/notifications";
import type { ReactNode } from "react";
import type { FeedbackStatus } from "../../constants";

const COLOR_BY_STATUS: Record<FeedbackStatus, string> = {
	error: "red",
	info: "blue",
	success: "teal",
	warning: "yellow",
};

export type ToastOptions = {
	/** Milliseconds, or false for a persistent toast. */
	autoClose?: number | false;
	feedbackStatus: FeedbackStatus;
	id?: string;
	message?: ReactNode;
	title: string;
};

const show = ({ autoClose, feedbackStatus, id, message, title }: ToastOptions) =>
	notifications.show({
		autoClose,
		color: COLOR_BY_STATUS[feedbackStatus],
		id,
		message: message ?? title,
		title: message ? title : undefined,
	});

const hide = (id: string) => notifications.hide(id);

const TOAST_API = { hide, show } as const;

/** Toasts of the page (rendered by the host's Notifications mount). The returned object is stable. */
export const useToast = () => TOAST_API;
