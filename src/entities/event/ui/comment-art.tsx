import { Fragment } from "react";
import { Box } from "@mui/material";

import done from "./assets/done.webp";
import fistBump from "./assets/fist-bump.webp";
import gift from "./assets/gift.webp";
import goal from "./assets/goal.webp";
import hatTip from "./assets/hat-tip.webp";
import hero from "./assets/hero.webp";
import highFive from "./assets/high-five.webp";
import hug from "./assets/hug.webp";
import love from "./assets/love.webp";
import rocket from "./assets/rocket.webp";
import smile from "./assets/smile.webp";
import star from "./assets/star.webp";

export const BONUTS_ART_PREFIX = ":bonuts_";
const BONUTS_ART_TOKEN = new RegExp(`(${BONUTS_ART_PREFIX}[a-z_]+:)`, "g");

export const commentArt = [
	{ code: "love", symbol: "❤️", src: love, displaySize: 26 },
	{ code: "star", symbol: "⭐", src: star, displaySize: 26 },
	{ code: "high_five", symbol: "🙌", src: highFive, displaySize: 26 },
	{ code: "rocket", symbol: "🚀", src: rocket, displaySize: 26 },
	{ code: "smile", symbol: "😊", src: smile, displaySize: 26 },
	{ code: "gift", symbol: "🎁", src: gift, displaySize: 26 },
	{ code: "done", symbol: "✅", src: done, displaySize: 104 },
	{ code: "hat_tip", symbol: "🎩", src: hatTip, displaySize: 104 },
	{ code: "hug", symbol: "🫂", src: hug, displaySize: 104 },
	{ code: "hero", symbol: "🦸", src: hero, displaySize: 104 },
	{ code: "fist_bump", symbol: "🤜🤛", src: fistBump, displaySize: 104 },
	{ code: "goal", symbol: "🥅", src: goal, displaySize: 104 },
];

export function CommentArt({ art, size }: { art: (typeof commentArt)[number]; size: number }) {
	return (
		<Box
			component="img"
			src={art.src}
			alt={art.symbol}
			loading="lazy"
			width={size}
			height={size}
			sx={{ display: size === 104 ? "block" : "inline-block", verticalAlign: "middle", objectFit: "contain" }}
		/>
	);
}

export function CommentContent({ content }: { content: string }) {
	let offset = 0;
	return content.split(BONUTS_ART_TOKEN).map((part) => {
		const start = offset;
		offset += part.length;
		const art = commentArt.find(({ code }) => part === `${BONUTS_ART_PREFIX}${code}:`);
		return <Fragment key={`${start}:${part}`}>{art ? <CommentArt art={art} size={art.displaySize} /> : part}</Fragment>;
	});
}
