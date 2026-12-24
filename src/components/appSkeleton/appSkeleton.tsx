import { Skeleton, type SkeletonProps } from "@mantine/core";

export type AppSkeletonProps = SkeletonProps & { testId?: string };

/** Placeholder block shown while content loads. */
export function AppSkeleton({ testId, ...props }: AppSkeletonProps) {
	return <Skeleton data-testid={testId} {...props} />;
}
