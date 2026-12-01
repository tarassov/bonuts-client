import type { TComment } from "@/types/model/comment";

export function getCommentAuthor({ profile, user_name, user_avatar }: TComment) {
	const name = profile?.user_name || user_name;
	const avatarUrl = profile?.user_avatar?.thumb?.url || user_avatar?.thumb?.url;
	const initials = name
		?.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part.charAt(0))
		.join("")
		.toUpperCase();

	return { name, avatarUrl, initials };
}
