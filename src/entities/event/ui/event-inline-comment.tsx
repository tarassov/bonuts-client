import { Avatar, Box, Stack, Typography } from "@mui/material";

import { useRelativeDateLabel } from "@/shared/lib/date";

import { getCommentAuthor } from "../lib/get-comment-author";

import { CommentContent } from "./comment-art";
import type { TComment } from "@/types/model/comment";

export function EventInlineComment({ comment }: { comment: TComment }) {
	const { date_string_utc, date_string, content } = comment;
	const { name, avatarUrl, initials } = getCommentAuthor(comment);
	const dateLabel = useRelativeDateLabel(date_string_utc ? new Date(date_string_utc) : undefined);

	return (
		<Stack component="li" direction="row" spacing={1} alignItems="flex-start">
			<Avatar
				src={avatarUrl || undefined}
				aria-hidden
				sx={{ width: 24, height: 24, fontSize: 11, bgcolor: "action.hover", color: "text.primary", borderRadius: 1.5, border: 1, borderColor: "divider" }}
			>
				{initials}
			</Avatar>
			<Box sx={{ minWidth: 0, flex: 1, overflowWrap: "anywhere" }}>
				<Stack direction="row" alignItems="baseline" flexWrap="wrap" columnGap={1}>
					<Typography variant="caption" fontWeight={600}>
						{name}
					</Typography>
					<Typography variant="caption" color="text.secondary" sx={{ marginInlineStart: "auto", flexShrink: 0 }}>
						{dateLabel || date_string}
					</Typography>
				</Stack>
				<Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
					<CommentContent content={content} />
				</Typography>
			</Box>
		</Stack>
	);
}
