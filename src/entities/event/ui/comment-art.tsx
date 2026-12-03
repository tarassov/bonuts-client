import { Box, styled } from "@mui/material";

import { COMMENT_ART_SIZE, type commentArt, parseCommentArt } from "../lib/comment-art";

import { useBntTranslate } from "@/hooks/use-bnt-translate";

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

export function CommentContent({ content }: { content: string }) {
	return parseCommentArt(content).map((part) => {
		if (part.kind === "emoji") return <CommentEmoji key={part.offset} symbol={part.symbol} />;
		if (part.kind === "sticker") return <CommentArt key={part.offset} art={part.sticker} />;

		return part.text;
	});
}
