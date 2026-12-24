import { DateInput, type DateInputProps } from "@mantine/dates";

export type AppDateInputProps = DateInputProps & { testId?: string };

/** Date field (ISO date strings); announces errors like AppInput. */
export function AppDateInput({ testId, ...props }: AppDateInputProps) {
	return <DateInput data-testid={testId} {...props} />;
}
