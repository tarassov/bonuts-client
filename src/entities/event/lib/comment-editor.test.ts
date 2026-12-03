import { describe, expect, it } from "vitest";

import { createCommentInlineContent } from "./comment-editor";

describe("createCommentInlineContent", () => {
	it("preserves a composed Unicode emoji in a text node", () => {
		expect(createCommentInlineContent("Thanks 👩🏽‍💻!")).toEqual([
			{ type: "text", text: "Thanks " },
			{ type: "text", text: "👩🏽‍💻" },
			{ type: "text", text: "!" },
		]);
	});

	it("creates a sticker node for a known token and preserves its order", () => {
		expect(createCommentInlineContent("🎉:bonuts_high_five: Nice work!")).toEqual([
			{ type: "text", text: "🎉" },
			{ type: "sticker", attrs: { token: ":bonuts_high_five:" } },
			{ type: "text", text: " Nice work!" },
		]);
	});

	it("preserves an unknown sticker token in a text node", () => {
		expect(createCommentInlineContent("Before :bonuts_unknown: after")).toEqual([{ type: "text", text: "Before :bonuts_unknown: after" }]);
	});
});
