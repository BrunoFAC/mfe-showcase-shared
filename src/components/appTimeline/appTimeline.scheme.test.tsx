import { describe, expect, it } from "vitest";
import { renderWithProviders } from "../../tests";
import { AppTimeline } from "./appTimeline";

const ITEMS = [
	{ id: "a", title: "Pendente" },
	{ id: "b", title: "Confirmada" },
	{ id: "c", title: "Enviada" },
];

describe("AppTimeline bullets (ADR-018)", () => {
	it("fills bullets with the scheme-aware surface and the current step with its own variable", () => {
		const { container } = renderWithProviders(<AppTimeline activeIndex={1} items={ITEMS} />);

		const fills = [...container.querySelectorAll(".mantine-Timeline-itemBullet")].map(
			(bullet) => bullet.getAttribute("style") ?? "",
		);

		expect(fills).toHaveLength(ITEMS.length);
		expect(fills[0]).toContain("var(--app-timeline-bullet)");
		expect(fills[1]).toContain("var(--app-timeline-current-bullet)");
		expect(fills[2]).toContain("var(--app-timeline-bullet)");
	});
});
