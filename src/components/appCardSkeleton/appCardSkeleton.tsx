import { Card, Skeleton, Stack } from "@mantine/core";

export type AppCardSkeletonProps = {
	/** Text lines under the title. */
	lineCount?: number;
};

const DEFAULT_LINE_COUNT = 5;
const TITLE_HEIGHT = 20;
const TITLE_WIDTH = "40%";
const LINE_HEIGHT = 12;
/** Repeated in order, so the placeholder reads like lines of text rather than a solid block. */
const LINE_WIDTHS = ["90%", "70%", "80%", "60%"];
const LINE_KEY = "line";

/** Loading placeholder shaped like a detail card: a title and a few lines of text. */
export function AppCardSkeleton({ lineCount = DEFAULT_LINE_COUNT }: AppCardSkeletonProps) {
	const keys = Array.from({ length: lineCount }, (_, position) => `${LINE_KEY}-${position}`);

	return (
		<Card padding="lg" withBorder>
			<Stack gap="sm">
				<Skeleton height={TITLE_HEIGHT} width={TITLE_WIDTH} />
				{keys.map((key, position) => (
					<Skeleton
						height={LINE_HEIGHT}
						key={key}
						width={LINE_WIDTHS[position % LINE_WIDTHS.length]}
					/>
				))}
			</Stack>
		</Card>
	);
}
