import { useMediaQuery, useTheme } from "@mui/material";

import { Modules } from "constants/modules";

import { useLoader } from "@/shared/ui/loader";
import { BntStack } from "@/shared/ui/stack";

import { useEventLoader } from "../model/use-event-loader";

import { EventCardStyled } from "./event-card-styled";
import { EventInlineComments } from "./event-inline-comments";

export function EventDetailed({ postId, hasInlineComments }: { postId?: number | string; hasInlineComments?: boolean }) {
	// loading more detailed event
	const { post: detailedPost, isLoading } = useEventLoader(postId);
	const theme = useTheme();
	const matchesDownSm = useMediaQuery(theme.breakpoints.down("sm"));
	useLoader(Modules.DetailedEvent, isLoading);

	if (!detailedPost) return null;

	if (hasInlineComments) {
		return (
			<BntStack className="width-100" alignItems="center" sx={{ px: { xs: 1, sm: 2 }, py: 2 }}>
				<EventCardStyled key={detailedPost.id} post={detailedPost} hasLoadedComments maxWidth={760} bodyMaxHeight="none" />
			</BntStack>
		);
	}

	return (
		<BntStack direction="column" className="width-100 p-4" alignItems="center" maxWidth={600} width={matchesDownSm ? undefined : 500}>
			<EventCardStyled post={detailedPost} preventNewModal bodyMaxHeight={700} maxWidth={matchesDownSm ? undefined : 600} />
			<BntStack width="100%">
				<EventInlineComments id={`event-comments-${detailedPost.id}`} postId={detailedPost.id} loadedPost={detailedPost} />
			</BntStack>
		</BntStack>
	);
}
