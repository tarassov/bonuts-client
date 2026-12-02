import type { KeyboardEvent } from "react";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { SendRounded } from "@mui/icons-material";
import { Button, Stack, TextField } from "@mui/material";

import { useNotification } from "@/shared/ui/notification";

import { CommentArtPicker } from "./comment-art-picker";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_c, texts_s, texts_w } from "@/services/localization/texts";

type TEventCommentFormProps = {
	onSubmit: (text: string) => Promise<void>;
};

export function EventCommentForm({ onSubmit }: TEventCommentFormProps) {
	const { t } = useBntTranslate();
	const input = useRef<HTMLTextAreaElement | null>(null);
	const { showResponseError } = useNotification();
	const {
		register,
		handleSubmit,
		reset,
		setValue,
		formState: { isSubmitting },
	} = useForm<{ comment: string }>({ defaultValues: { comment: "" } });
	const commentLabel = t(texts_w.write_comment);
	const { ref: commentInputRef, ...commentField } = register("comment", { validate: (value) => Boolean(value.trim()) });

	const submitComment = async ({ comment }: { comment: string }) => {
		const text = comment.trim();
		if (!text || isSubmitting) return;

		try {
			await onSubmit(text);
			reset();
		} catch (submitError) {
			showResponseError(submitError);
		}
	};

	const handleCommentKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.key !== "Enter" || !event.ctrlKey || event.nativeEvent.isComposing) return;

		event.preventDefault();
		if (!event.repeat && !isSubmitting) {
			event.currentTarget.closest("form")?.requestSubmit();
		}
	};

	const insertCommentArt = (value: string) => {
		const field = input.current;
		if (!field) return;

		const start = field.selectionStart;
		setValue("comment", field.value.slice(0, start) + value + field.value.slice(field.selectionEnd), { shouldDirty: true });
		requestAnimationFrame(() => {
			field.focus();
			field.setSelectionRange(start + value.length, start + value.length);
		});
	};

	return (
		<Stack component="form" direction="row" alignItems="flex-end" spacing={1} onSubmit={handleSubmit(submitComment)}>
			<TextField
				fullWidth
				multiline
				maxRows={4}
				size="small"
				placeholder={t(texts_c.comment, { capitalize: true })}
				sx={{ minWidth: 0 }}
				slotProps={{
					input: { sx: { borderRadius: 2, minHeight: { xs: 44, sm: 40 }, py: 1, "& textarea": { py: 0 } } },
					htmlInput: { "aria-label": commentLabel, "aria-keyshortcuts": "Control+Enter", onKeyDown: handleCommentKeyDown, readOnly: isSubmitting },
				}}
				inputRef={(field: HTMLTextAreaElement | null) => {
					input.current = field;
					commentInputRef(field);
				}}
				{...commentField}
			/>
			<CommentArtPicker disabled={isSubmitting} onSelect={insertCommentArt} />
			<Button type="submit" aria-label={t(texts_s.send)} disabled={isSubmitting} sx={{ flexShrink: 0, minWidth: 44, minHeight: 44, borderRadius: 2, px: 0, bgcolor: "action.hover" }}>
				<SendRounded fontSize="small" aria-hidden />
			</Button>
		</Stack>
	);
}
