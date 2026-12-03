import { describe, expect, it } from "vitest";

import { parseCommentContent } from "./parse-comment-content";

describe("parseCommentContent", () => {
	it("keeps a composed Unicode emoji in one part and reports its offset", () => {
		expect(parseCommentContent("Thanks 👩🏽‍💻!", [])).toEqual([
			{ kind: "text", text: "Thanks " },
			{ kind: "emoji", symbol: "👩🏽‍💻", offset: 7 },
			{ kind: "text", text: "!" },
		]);
	});

	it("resolves a known sticker using the supplied catalog", () => {
		const sticker = { code: "high_five", src: "high-five.webp" };

		expect(parseCommentContent("🎉:bonuts_high_five:", [sticker])).toEqual([
			{ kind: "emoji", symbol: "🎉", offset: 0 },
			{ kind: "sticker", sticker, offset: 2 },
		]);
	});

	it("preserves an unknown sticker token as part of the surrounding text", () => {
		expect(parseCommentContent("Before :bonuts_unknown: after", [{ code: "high_five" }])).toEqual([{ kind: "text", text: "Before :bonuts_unknown: after" }]);
	});
});
