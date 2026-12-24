import { describe, expect, it } from "vitest";
import { toPositiveInteger, toTotalPages } from "./parsers";

describe("toPositiveInteger", () => {
	it.each([
		["42", 42],
		["1", 1],
		["0", undefined],
		["-3", undefined],
		["4.2", undefined],
		["007", undefined],
		["abc", undefined],
		["", undefined],
		[null, undefined],
	])("reads %s as %s", (value, expected) => {
		expect(toPositiveInteger(value)).toBe(expected);
	});
});

describe("toTotalPages", () => {
	it.each([
		[{ pageNumber: 1, pageSize: 10, totalItems: 20 }, 2],
		[{ pageNumber: 1, pageSize: 10, totalItems: 21 }, 3],
		[{ pageNumber: 1, pageSize: 10, totalItems: 0 }, 0],
		[{ pageNumber: 1, pageSize: 0, totalItems: 5 }, 0],
	])("%o → %i pages", (pagination, expected) => {
		expect(toTotalPages(pagination)).toBe(expected);
	});
});
