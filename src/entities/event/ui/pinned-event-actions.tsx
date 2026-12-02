import { useId, useState } from "react";

import { useNotification } from "@/shared/ui/notification";

import { useEventLogic } from "../model/use-event-logic";

import { EventCardActions } from "./event-card-actions";
import { EventInlineComments } from "./event-inline-comments";
import type { TPost } from "@/types/model/post";

export function PinnedEventActions({ post }: { post: TPost }) {
	const commentsId = useId();
	const [areCommentsExpanded, setAreCommentsExpanded] = useState(false);
	const { toggleLike } = useEventLogic();
	const { showResponseError } = useNotification();

	const toggleComments = () => setAreCommentsExpanded((isExpanded) => !isExpanded);
	const handleLike = async () => {
		try {
			await toggleLike(post);
		} catch (error) {
			showResponseError(error);
		}
	};

	return (
		<>
			<EventCardActions post={post} onLike={handleLike} onComment={toggleComments} commentsExpanded={areCommentsExpanded} commentsId={areCommentsExpanded ? commentsId : undefined} hasDate={false} />
			{post.commentable && areCommentsExpanded && <EventInlineComments id={commentsId} postId={post.id} />}
		</>
	);
}
