import { TextEditorNodeName, textEditorExtensions } from "@/shared/lib/text-editor";

import { COMMENT_ART_SIZE, parseCommentArt } from "../ui/comment-art";

import { BONUTS_ART_PREFIX } from "./parse-comment-content";
import { type JSONContent, Node } from "@tiptap/core";

const STICKER_NODE_NAME = "sticker";
const STICKER_DATA_ATTRIBUTE = "data-sticker";

function getSticker(token: string) {
	const [part, remainder] = parseCommentArt(token);
	return !remainder && part?.kind === "sticker" ? part.sticker : undefined;
}

export function commentEditorExtensions(translate: (key?: string) => string) {
	const Sticker = Node.create({
		name: STICKER_NODE_NAME,
		group: "inline",
		inline: true,
		atom: true,
		addAttributes: () => ({ token: { default: "", rendered: false } }),
		parseHTML: () => [
			{
				tag: `img[${STICKER_DATA_ATTRIBUTE}]`,
				getAttrs: (element) => {
					const token = element.getAttribute(STICKER_DATA_ATTRIBUTE);
					return token && getSticker(token) ? { token } : false;
				},
			},
		],
		renderHTML: ({ node }) => {
			const token = String(node.attrs.token);
			const sticker = getSticker(token);
			const alt = sticker ? ("label" in sticker ? translate(sticker.label) : sticker.symbol) : "";

			return ["img", { [STICKER_DATA_ATTRIBUTE]: token, src: sticker?.src, alt, width: COMMENT_ART_SIZE, height: COMMENT_ART_SIZE }];
		},
		renderText: ({ node }) => String(node.attrs.token),
	});

	return [...textEditorExtensions, Sticker];
}

export function createCommentInlineContent(value: string): JSONContent[] {
	return parseCommentArt(value).map((part) => {
		switch (part.kind) {
			case "sticker":
				return { type: STICKER_NODE_NAME, attrs: { token: `${BONUTS_ART_PREFIX}${part.sticker.code}:` } };
			case "emoji":
				return { type: TextEditorNodeName.Text, text: part.symbol };
			default:
				return { type: TextEditorNodeName.Text, text: part.text };
		}
	});
}

export function createCommentDocument(value: string): JSONContent {
	return {
		type: TextEditorNodeName.Document,
		content: value.split(/\r?\n/).map((line) => ({
			type: TextEditorNodeName.Paragraph,
			content: createCommentInlineContent(line),
		})),
	};
}
