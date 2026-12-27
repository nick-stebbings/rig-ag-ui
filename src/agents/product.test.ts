import { describe, expect, it } from "vitest";
import {
	PRODUCT_CONTEXT_TYPE,
	productContext,
	productIdFromContext,
	productIdFromHeader,
} from "./product";

describe("productIdFromHeader", () => {
	it("accepts a short token", () => {
		expect(productIdFromHeader("ads")).toBe("ads");
		expect(productIdFromHeader(" leads-2 ")).toBe("leads-2");
	});

	it("refuses a missing, repeated or malformed value", () => {
		expect(productIdFromHeader(undefined)).toBeUndefined();
		expect(productIdFromHeader(["ads", "leads"])).toBeUndefined();
		expect(productIdFromHeader("")).toBeUndefined();
		expect(productIdFromHeader("Ads")).toBeUndefined();
		expect(productIdFromHeader("-ads")).toBeUndefined();
		expect(productIdFromHeader("ads\nx")).toBeUndefined();
		expect(productIdFromHeader("a".repeat(65))).toBeUndefined();
	});
});

describe("productContext", () => {
	it("adds one entry for a valid header", () => {
		expect(productContext({ "x-agentiff-product": "leads" })).toEqual([
			{ type: PRODUCT_CONTEXT_TYPE, value: "leads" },
		]);
	});

	it("adds nothing without a valid header", () => {
		expect(productContext({})).toEqual([]);
		expect(productContext({ "x-agentiff-product": "<x>" })).toEqual([]);
	});
});

describe("productIdFromContext", () => {
	it("reads the product entry", () => {
		const context = [
			{ type: "agent_id", value: "general" },
			{ type: PRODUCT_CONTEXT_TYPE, value: "leads" },
		];
		expect(productIdFromContext(context)).toBe("leads");
	});

	it("refuses a missing or malformed entry", () => {
		expect(productIdFromContext([])).toBeUndefined();
		expect(
			productIdFromContext([{ type: PRODUCT_CONTEXT_TYPE, value: 7 }]),
		).toBeUndefined();
		expect(
			productIdFromContext([{ type: PRODUCT_CONTEXT_TYPE, value: "A B" }]),
		).toBeUndefined();
	});
});
