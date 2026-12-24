import { describe, expect, it } from "vitest";
import { decodeSessionToken, encodeSessionToken } from "./sessionToken";

describe("session token", () => {
	it("round-trips the employee and the role, with or without the Bearer prefix", () => {
		const token = encodeSessionToken({ employeeId: "E001", role: "operator" });

		expect(token).toBe("mock.E001.operator");
		expect(decodeSessionToken(token)).toEqual({ employeeId: "E001", role: "operator" });
		expect(decodeSessionToken(`Bearer ${token}`)).toEqual({ employeeId: "E001", role: "operator" });
	});

	it.each([
		[null],
		[undefined],
		[""],
		["Bearer "],
		["fake-token"],
		["other.E001.operator"],
		["mock.E001.superuser"],
		["mock..operator"],
		["mock.E001.operator.extra"],
		["mock.E001"],
	])("rejects %s", (value) => {
		expect(decodeSessionToken(value)).toBeUndefined();
	});
});
