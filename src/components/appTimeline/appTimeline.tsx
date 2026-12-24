import { Text, Timeline } from "@mantine/core";
import { THEME_VARIABLES, themeVar } from "../../theme/themeVariables";

export type AppTimelineItem = { description?: string; id: string; title: string };

export type AppTimelineProps = {
	/** Index of the last reached item (0-based). */
	activeIndex: number;
	items: AppTimelineItem[];
	testId?: string;
};

/** Bullets are filled with the card surface, the current step with the primary color in dark (ADR-018). */
const bulletStyles = (isCurrent: boolean) => ({
	itemBullet: {
		backgroundColor: themeVar(
			isCurrent ? THEME_VARIABLES.timelineCurrentBullet : THEME_VARIABLES.timelineBullet,
		),
	},
});

/** Vertical timeline of events (e.g. an order's status history). */
export function AppTimeline({ activeIndex, items, testId }: AppTimelineProps) {
	return (
		<Timeline active={activeIndex} bulletSize={18} data-testid={testId} lineWidth={2}>
			{items.map((item, index) => (
				<Timeline.Item
					key={item.id}
					styles={bulletStyles(index === activeIndex)}
					title={item.title}
				>
					{item.description && (
						<Text c="dimmed" size="sm">
							{item.description}
						</Text>
					)}
				</Timeline.Item>
			))}
		</Timeline>
	);
}
