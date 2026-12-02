import { Box, styled } from "@mui/material";

import { parseCommentContent } from "../lib/parse-comment-content";

import done from "./assets/done.webp";
import fistBump from "./assets/fist-bump.webp";
import gift from "./assets/gift.webp";
import goal from "./assets/goal.webp";
import hatTip from "./assets/hat-tip.webp";
import hero from "./assets/hero.webp";
import highFive from "./assets/high-five.webp";
import hug from "./assets/hug.webp";
import love from "./assets/love.webp";
import respect from "./assets/respect.webp";
import rocket from "./assets/rocket.webp";
import smile from "./assets/smile.webp";
import star from "./assets/star.webp";
import wellMade from "./assets/well-made.webp";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_r, texts_w } from "@/services/localization/texts";

export const COMMENT_ART_SIZE = 36;

const Emoji = styled("span")({
	display: "inline-block",
	width: COMMENT_ART_SIZE,
	height: COMMENT_ART_SIZE,
	// Color emoji fonts can draw glyphs wider than their font size.
	fontSize: 28,
	lineHeight: `${COMMENT_ART_SIZE}px`,
	textAlign: "center",
	verticalAlign: "middle",
});

export const commentArt = [
	{ code: "love", symbol: "❤️", src: love },
	{ code: "star", symbol: "⭐", src: star },
	{ code: "high_five", symbol: "🙌", src: highFive },
	{ code: "rocket", symbol: "🚀", src: rocket },
	{ code: "smile", symbol: "😊", src: smile },
	{ code: "gift", symbol: "🎁", src: gift },
	{ code: "done", symbol: "✅", src: done },
	{ code: "hat_tip", symbol: "🎩", src: hatTip },
	{ code: "hug", symbol: "🫂", src: hug },
	{ code: "hero", symbol: "🦸", src: hero },
	{ code: "fist_bump", symbol: "🤜🤛", src: fistBump },
	{ code: "goal", symbol: "🥅", src: goal },
	{ code: "well_made", label: texts_w.well_made, src: wellMade },
	{ code: "respect", label: texts_r.respect, src: respect },
];

export function CommentArt({ art }: { art: (typeof commentArt)[number] }) {
	const { t } = useBntTranslate();

	return (
		<Box
			component="img"
			src={art.src}
			alt={"label" in art ? t(art.label) : art.symbol}
			loading="lazy"
			width={COMMENT_ART_SIZE}
			height={COMMENT_ART_SIZE}
			sx={{ display: "inline-block", verticalAlign: "middle", objectFit: "contain" }}
		/>
	);
}

export function CommentEmoji({ symbol }: { symbol: string }) {
	return <Emoji>{symbol}</Emoji>;
}

export function parseCommentArt(content: string) {
	return parseCommentContent(content, commentArt);
}

export function CommentContent({ content }: { content: string }) {
	return parseCommentArt(content).map((part) => {
		if (part.kind === "emoji") return <CommentEmoji key={part.offset} symbol={part.symbol} />;
		if (part.kind === "sticker") return <CommentArt key={part.offset} art={part.sticker} />;

		return part.text;
	});
}
