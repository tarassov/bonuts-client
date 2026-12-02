import type { KeyboardEvent } from "react";
import { useController, useForm } from "react-hook-form";
import { SendRounded } from "@mui/icons-material";
import { Button, Stack } from "@mui/material";

import { useNotification } from "@/shared/ui/notification";

import { useCommentEditor } from "../model/use-comment-editor";

import { CommentArtPicker } from "./comment-art-picker";
import { EventCommentInput } from "./event-comment-form.styles";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_c, texts_s, texts_w } from "@/services/localization/texts";

type TEventCommentFormProps = {
	onSubmit: (text: string) => Promise<void>;
};

export function EventCommentForm({ onSubmit }: TEventCommentFormProps) {
	const { t } = useBntTranslate();
	const { showResponseError } = useNotification();
	const {
		control,
		handleSubmit,
		reset,
		formState: { isSubmitting },
	} = useForm<{ comment: string }>({ defaultValues: { comment: "" } });
	const {
		field: { ref, onChange, onBlur, value },
	} = useController({
		control,
		name: "comment",
		rules: { validate: (comment) => Boolean(comment.trim()) },
	});
	const { mountRef, rememberSelection, insertArt } = useCommentEditor({
		value,
		label: t(texts_w.write_comment),
		keyShortcuts: "Control+Enter",
		isReadOnly: isSubmitting,
		onChange,
		onBlur,
		onEditorElement: ref,
	});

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

	return (
		<Stack component="form" direction="row" alignItems="flex-end" spacing={1} onSubmit={handleSubmit(submitComment)}>
			<EventCommentInput ref={mountRef} data-placeholder={t(texts_c.comment, { capitalize: true })} onKeyDown={handleCommentKeyDown} />
			<CommentArtPicker disabled={isSubmitting} onSelect={insertArt} onTriggerPointerDown={rememberSelection} />
			<Button type="submit" aria-label={t(texts_s.send)} disabled={isSubmitting} sx={{ flexShrink: 0, minWidth: 44, minHeight: 44, borderRadius: 2, px: 0, bgcolor: "action.hover" }}>
				<SendRounded fontSize="small" aria-hidden />
			</Button>
		</Stack>
	);
}
