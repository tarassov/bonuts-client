import { useRef } from "react";
import { Close, PushPinOutlined } from "@mui/icons-material";
import { Button, IconButton, useTheme } from "@mui/material";

import { useFormattedDate } from "@/shared/lib/date";
import { BntBox } from "@/shared/ui/box";
import { ProfileAvatar } from "@/shared/ui/profile-avatar";
import { BntStack } from "@/shared/ui/stack";
import { BntTypography } from "@/shared/ui/typography";

import { EventImages } from "./event-images";
import { PinnedEventActions } from "./pinned-event-actions";
import { PinnedEventsList } from "./pinned-events-list";
import { PinnedChip, PinnedDotButton, PinnedPanel, PinnedPanelBody, PinnedPanelText } from "./pinned-events-strip-styled";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_a, texts_n, texts_p } from "@/services/localization/texts";
import type { TPost } from "@/types/model/post";

type TPinnedEventsPanelProps = {
	posts: Array<TPost>;
	index: number;
	label: string;
	isListOpen: boolean;
	onClose: VoidFunction;
	onSelect: (index: number) => void;
	onToggleList: VoidFunction;
};

export function PinnedEventsPanel({ posts, index, label, isListOpen, onClose, onSelect, onToggleList }: TPinnedEventsPanelProps) {
	const { translate } = useBntTranslate();
	const { getFormattedDate } = useFormattedDate();
	const theme = useTheme();
	const current = posts[index];
	const listButton = useRef<HTMLButtonElement>(null);
	const selectFromList = (nextIndex: number) => {
		onSelect(nextIndex);
		listButton.current?.focus();
	};
	const { profile, content, images, pinned_at, date_string_utc } = current;
	const hasMany = posts.length > 1;
	const pinnedOnLabel = translate(texts_p.pinned_on, {
		date: getFormattedDate(pinned_at || date_string_utc, { day: "2-digit", month: "long" }),
	});
	const mutedColor = { color: theme.palette.neutral.dark, opacity: 0.72 };

	return (
		<PinnedPanel data-testid="pinned-events-panel">
			<PinnedPanelBody>
				<BntStack direction="row" alignItems="center" gap={1} sx={{ mb: 1.5 }}>
					<PinnedChip>
						<PushPinOutlined />
						{label}
					</PinnedChip>
					<IconButton size="small" onClick={onClose} aria-label={translate(texts_p.pinned, { capitalize: true })} sx={{ ml: "auto", ...mutedColor }}>
						<Close />
					</IconButton>
				</BntStack>

				<BntStack direction="row" alignItems="center" gap={1.5}>
					<ProfileAvatar avatarUrl={profile.user_avatar?.thumb?.url} name={profile.user_name} hasOnlineBadge isOnline={Boolean(profile.is_online)} />
					<BntBox sx={{ flex: 1, minWidth: 0 }}>
						<BntTypography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
							{profile.user_name}
						</BntTypography>
						<BntTypography variant="caption" sx={mutedColor}>
							{[profile.position, pinnedOnLabel].filter(Boolean).join(" · ")}
						</BntTypography>
					</BntBox>
				</BntStack>

				<PinnedPanelText>{content}</PinnedPanelText>
				<EventImages images={images} imageLabel={translate(texts_p.photos)} />

				{hasMany && (
					<BntStack direction="row" alignItems="center" gap={1} flexWrap="wrap" sx={{ mt: 1.75 }}>
						<Button
							ref={listButton}
							variant="text"
							color="inherit"
							size="small"
							onClick={onToggleList}
							sx={{ borderRadius: "12px", textTransform: "none", fontWeight: 600, ...mutedColor, opacity: 0.8 }}
						>
							{translate(texts_a.all_pinned, { capitalize: true })}
						</Button>
						<BntStack direction="row" gap={1} sx={{ ml: "auto" }}>
							{posts.map((post, dotIndex) => (
								<PinnedDotButton
									key={post.id}
									type="button"
									isActive={dotIndex === index}
									onClick={() => onSelect(dotIndex)}
									aria-label={translate(texts_n.next_pinned, { capitalize: true })}
									data-testid="pinned-events-dot"
								/>
							))}
						</BntStack>
					</BntStack>
				)}

				{isListOpen && hasMany ? <PinnedEventsList posts={posts} activeIndex={index} onSelect={selectFromList} /> : null}
			</PinnedPanelBody>
			{(current.likeable || current.commentable) && <PinnedEventActions key={current.id} post={current} />}
		</PinnedPanel>
	);
}
