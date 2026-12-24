import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import { applyOptimisticUpdate } from "./applyOptimisticUpdate";

const PAGE_ONE = ["list", { page: 1 }];
const PAGE_TWO = ["list", { page: 2 }];
const OTHER = ["other"];
const timesTen = (items: number[]) => items.map((item) => item * 10);

describe("applyOptimisticUpdate", () => {
	it("writes the prediction into every query under the key and leaves other queries alone", async () => {
		const client = new QueryClient();
		client.setQueryData(PAGE_ONE, [1, 2]);
		client.setQueryData(PAGE_TWO, [3]);
		client.setQueryData(OTHER, [9]);

		await applyOptimisticUpdate<number[]>(client, ["list"], timesTen);

		expect(client.getQueryData(PAGE_ONE)).toEqual([10, 20]);
		expect(client.getQueryData(PAGE_TWO)).toEqual([30]);
		expect(client.getQueryData(OTHER)).toEqual([9]);
	});

	it("restores every snapshot on rollback", async () => {
		const client = new QueryClient();
		client.setQueryData(PAGE_ONE, [1, 2]);
		client.setQueryData(PAGE_TWO, [3]);

		const rollback = await applyOptimisticUpdate<number[]>(client, ["list"], timesTen);
		rollback();

		expect(client.getQueryData(PAGE_ONE)).toEqual([1, 2]);
		expect(client.getQueryData(PAGE_TWO)).toEqual([3]);
	});

	it("does not create data for a key that has none cached", async () => {
		const client = new QueryClient();
		await applyOptimisticUpdate<number[]>(client, PAGE_ONE, timesTen);
		expect(client.getQueryData(PAGE_ONE)).toBeUndefined();
	});
});
