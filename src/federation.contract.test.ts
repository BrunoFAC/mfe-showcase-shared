import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import exposes from "../federation.exposes.json" with { type: "json" };

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const TEST_ONLY_FOLDER = "./src/tests/";

describe("shared federation contract", () => {
	it("points every exposed module at an existing entry file", () => {
		for (const entry of Object.values(exposes)) {
			expect(existsSync(path.resolve(REPO_ROOT, entry)), entry).toBe(true);
		}
	});

	it("never exposes the test utilities", () => {
		for (const entry of Object.values(exposes)) {
			expect(entry.startsWith(TEST_ONLY_FOLDER)).toBe(false);
		}
	});
});
