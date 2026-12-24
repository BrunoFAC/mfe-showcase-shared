import { Radio, type RadioGroupProps, Stack } from "@mantine/core";
import { MANTINE_RADIO_BORDERS, THEME_VARIABLES, themeVar } from "../../theme/themeVariables";

export type AppRadioOption = { description?: string; label: string; value: string };

export type AppRadioGroupProps = Omit<RadioGroupProps, "children"> & {
	options: AppRadioOption[];
	testId?: string;
};

/**
 * The unchecked outline reads the scheme-aware radio border (3:1 against the card in both schemes,
 * WCAG 1.4.11, ADR-018); checked and disabled radios keep Mantine's own colors.
 */
const RADIO_STYLES = {
	radio: Object.fromEntries(
		MANTINE_RADIO_BORDERS.map((variable) => [variable, themeVar(THEME_VARIABLES.radioBorder)]),
	),
};

/** Labelled radio list; the group label and error are announced by Mantine. */
export function AppRadioGroup({ options, testId, ...props }: AppRadioGroupProps) {
	return (
		<Radio.Group data-testid={testId} {...props}>
			<Stack gap="sm" mt="xs">
				{options.map((option) => (
					<Radio
						description={option.description}
						key={option.value}
						label={option.label}
						styles={RADIO_STYLES}
						value={option.value}
					/>
				))}
			</Stack>
		</Radio.Group>
	);
}
