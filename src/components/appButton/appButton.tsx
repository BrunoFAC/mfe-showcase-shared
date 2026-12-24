import { Button, type ButtonProps } from "@mantine/core";
import type { MouseEventHandler, PropsWithChildren } from "react";

export type AppButtonProps = PropsWithChildren<
	ButtonProps & {
		"aria-label"?: string;
		form?: string;
		onClick?: MouseEventHandler<HTMLButtonElement>;
		testId?: string;
		type?: "button" | "reset" | "submit";
	}
>;

/** Button of the design system; defaults to type="button" so it never submits a form by accident. */
export function AppButton({ children, testId, type = "button", ...props }: AppButtonProps) {
	return (
		<Button data-testid={testId} type={type} {...props}>
			{children}
		</Button>
	);
}
