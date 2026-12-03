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
import { parseCommentContent } from "./parse-comment-content";
import { texts_r, texts_w } from "@/services/localization/texts";

export const COMMENT_ART_SIZE = 36;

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

export function parseCommentArt(content: string) {
	return parseCommentContent(content, commentArt);
}
