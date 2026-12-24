import { type ElementProps, NumberInput, type NumberInputProps } from "@mantine/core";
import type { Ref } from "react";

export type AppNumberInputProps = NumberInputProps &
	ElementProps<"input", "size" | "type" | "onChange" | "value" | "defaultValue"> & {
		ref?: Ref<HTMLInputElement>;
		testId?: string;
	};

/** Numeric field; announces errors like AppInput. */
export function AppNumberInput({ testId, ...props }: AppNumberInputProps) {
	return <NumberInput data-testid={testId} {...props} />;
}
