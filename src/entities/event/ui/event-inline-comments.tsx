import { useState } from "react";
import { History } from "@mui/icons-material";
import { Alert, Button, LinearProgress, Stack } from "@mui/material";

import { useEventLoader } from "../model/use-event-loader";
import { useEventLogic } from "../model/use-event-logic";

import { EventCommentForm } from "./event-comment-form";
import { EventInlineComment } from "./event-inline-comment";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_e, texts_l, texts_r, texts_s } from "@/services/localization/texts";
import type { TPost } from "@/types/model/post";

const INLINE_COMMENT_LIMIT = 3;

type TEventInlineCommentsProps = {
	id: string;
	postId: TPost["id"];
	loadedPost?: TPost;
};

export function EventInlineComments({ id, postId, loadedPost }: TEventInlineCommentsProps) {
	const { t } = useBntTranslate();
	const [areAllCommentsVisible, setAreAllCommentsVisible] = useState(false);
	const { post: fetchedPost, isFetching, error, refetch } = useEventLoader(loadedPost ? undefined : postId);
	const post = loadedPost ?? fetchedPost;
	const { createComment } = useEventLogic();

	const comments = post?.comments ?? [];
	const showAll = Boolean(loadedPost) || areAllCommentsVisible;
	const visibleComments = (showAll ? [...comments] : comments.slice(0, INLINE_COMMENT_LIMIT)).reverse();
	const showHistoryAction = !showAll && comments.length > INLINE_COMMENT_LIMIT;
	const showAllComments = () => setAreAllCommentsVisible(true);

	return (
		<Stack id={id} spacing={1.5} aria-busy={isFetching} sx={{ borderTop: 1, borderColor: "divider", px: { xs: 2, sm: 2.5 }, py: 1.5 }}>
			{isFetching && !post ? <LinearProgress aria-label={t(texts_l.loading)} /> : null}
			{error || (!post && !isFetching) ? (
				<Alert severity="error" action={<Button onClick={refetch}>{t(texts_r.retry)}</Button>}>
					{t(texts_e.error, { capitalize: true })}
				</Alert>
			) : null}
			{showHistoryAction ? (
				<Button
					size="small"
					startIcon={<History color="primary" />}
					onClick={showAllComments}
					sx={{ alignSelf: "center", minHeight: 44, textTransform: "none", borderRadius: 20, color: "text.secondary" }}
				>
					{t(texts_s.show_all_comments)}
				</Button>
			) : null}
			{visibleComments.length > 0 ? (
				<Stack component="ul" spacing={1.75} sx={{ p: 0, m: 0, listStyle: "none" }}>
					{visibleComments.map((comment) => (
						<EventInlineComment key={comment.id} comment={comment} />
					))}
				</Stack>
			) : null}
			{post ? <EventCommentForm onSubmit={(text) => createComment(post, text)} /> : null}
		</Stack>
	);
}
