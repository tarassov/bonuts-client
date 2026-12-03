import type { MouseEvent } from "react";
import { useState } from "react";
import { EmojiEmotionsOutlined } from "@mui/icons-material";
import { IconButton, Popover, Stack } from "@mui/material";

import { commentArt } from "../lib/comment-art";
import { BONUTS_ART_PREFIX } from "../lib/parse-comment-content";

import { CommentArt, CommentEmoji } from "./comment-art";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_c } from "@/services/localization/texts";

const COMMENT_EMOJIS = [
	"\u{1F60A}", // Smiling face
	"\u{1F44F}", // Clapping hands
	"\u2764\uFE0F", // Red heart in emoji presentation
	"\u{1F64C}", // Raised hands
	"\u{1F369}", // Donut
	"\u{1F389}", // Party popper
];

const ART_BUTTON_SX = { width: 44, height: 44, p: 0 };

type TCommentArtPickerProps = {
	disabled: boolean;
	onTriggerPointerDown?: () => void;
	onSelect: (value: string) => void;
};

export function CommentArtPicker({ disabled, onSelect, onTriggerPointerDown }: TCommentArtPickerProps) {
	const { t } = useBntTranslate();
	const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);

	const openArtPicker = (event: MouseEvent<HTMLButtonElement>) => setAnchor(event.currentTarget);
	const closeArtPicker = () => setAnchor(null);
	const selectArt = (value: string) => {
		closeArtPicker();
		onSelect(value);
	};

	return (
		<>
			<IconButton type="button" aria-label={t(texts_c.choose_emoji)} onClick={openArtPicker} onPointerDown={onTriggerPointerDown} disabled={disabled} sx={{ width: 44, height: 44 }}>
				<EmojiEmotionsOutlined />
			</IconButton>
			<Popover open={Boolean(anchor)} anchorEl={anchor} onClose={closeArtPicker} anchorOrigin={{ vertical: "top", horizontal: "right" }} transformOrigin={{ vertical: "bottom", horizontal: "right" }}>
				<Stack spacing={1} sx={{ p: 1, maxWidth: "calc(100vw - 32px)" }}>
					<Stack direction="row" flexWrap="wrap">
						{COMMENT_EMOJIS.map((symbol) => (
							<IconButton type="button" key={symbol} onClick={() => selectArt(symbol)} sx={ART_BUTTON_SX}>
								<CommentEmoji symbol={symbol} />
							</IconButton>
						))}
					</Stack>
					<Stack direction="row" flexWrap="wrap" sx={{ maxWidth: 264 }}>
						{commentArt.map((art) => (
							<IconButton type="button" key={art.code} onClick={() => selectArt(`${BONUTS_ART_PREFIX}${art.code}:`)} sx={ART_BUTTON_SX}>
								<CommentArt art={art} />
							</IconButton>
						))}
					</Stack>
				</Stack>
			</Popover>
		</>
	);
}
