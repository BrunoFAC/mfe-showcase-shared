import { describe, expect, it } from "vitest";
import { hasRoleAtLeast, isRole } from "./roleHelper";

describe("hasRoleAtLeast", () => {
	it.each([
		["viewer", "viewer", true],
		["viewer", "operator", false],
		["operator", "viewer", true],
		["operator", "operator", true],
		["operator", "admin", false],
		["admin", "operator", true],
		[null, "viewer", false],
		[undefined, "viewer", false],
	] as const)("%s at least %s → %s", (role, minimum, expected) => {
		expect(hasRoleAtLeast(role, minimum)).toBe(expected);
	});
});

describe("isRole", () => {
	it.each([
		["viewer", true],
		["admin", true],
		["superuser", false],
		["", false],
		[undefined, false],
		[1, false],
	])("%s → %s", (value, expected) => {
		expect(isRole(value)).toBe(expected);
	});
});
