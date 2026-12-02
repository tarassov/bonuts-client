import emojiRegex from "emoji-regex";

export const BONUTS_ART_PREFIX = ":bonuts_";

const TEXT_PRESENTATION_SELECTOR = "\uFE0E";
const SINGLE_CODE_POINT = /^.$/u;
const DEFAULT_EMOJI_PRESENTATION = /\p{Emoji_Presentation}/u;
const emojiPattern = emojiRegex();
const COMMENT_ART_TOKEN = new RegExp(`${BONUTS_ART_PREFIX}[a-z_]+:|${emojiPattern.source}`, emojiPattern.flags);

type TCommentToken<TSticker> = { kind: "emoji"; symbol: string; offset: number } | { kind: "sticker"; sticker: TSticker; offset: number };
type TCommentPart<TSticker> = { kind: "text"; text: string } | TCommentToken<TSticker>;

function usesTextPresentation(symbol: string, nextCharacter: string | undefined): boolean {
	if (nextCharacter === TEXT_PRESENTATION_SELECTOR) return true;

	// emoji-regex also matches single symbols that default to text, such as ©.
	return SINGLE_CODE_POINT.test(symbol) && !DEFAULT_EMOJI_PRESENTATION.test(symbol);
}

function resolveCommentToken<TSticker extends { code: string }>(token: string, offset: number, nextCharacter: string | undefined, stickers: readonly TSticker[]): TCommentToken<TSticker> | undefined {
	if (token.startsWith(BONUTS_ART_PREFIX)) {
		const stickerCode = token.slice(BONUTS_ART_PREFIX.length, -1);
		const sticker = stickers.find(({ code }) => code === stickerCode);

		return sticker ? { kind: "sticker", sticker, offset } : undefined;
	}

	if (usesTextPresentation(token, nextCharacter)) return undefined;

	return { kind: "emoji", symbol: token, offset };
}

export function parseCommentContent<TSticker extends { code: string }>(content: string, stickers: readonly TSticker[]): TCommentPart<TSticker>[] {
	const parts: TCommentPart<TSticker>[] = [];
	let textStart = 0;

	for (const match of content.matchAll(COMMENT_ART_TOKEN)) {
		const [token] = match;
		const offset = match.index;
		const tokenEnd = offset + token.length;
		const part = resolveCommentToken(token, offset, content[tokenEnd], stickers);

		// Skipped matches are included in the next text slice.
		if (!part) continue;

		if (textStart < offset) {
			parts.push({ kind: "text", text: content.slice(textStart, offset) });
		}
		parts.push(part);
		textStart = tokenEnd;
	}

	if (textStart < content.length) {
		parts.push({ kind: "text", text: content.slice(textStart) });
	}

	return parts;
}
