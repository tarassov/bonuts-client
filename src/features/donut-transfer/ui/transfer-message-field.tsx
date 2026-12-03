import { useId } from "react";
import { useController } from "react-hook-form";
import { Stack, Typography } from "@mui/material";

import { CommentArtPicker, useCommentEditor } from "@/entities/event";

import type { TTransferForm } from "../model/transfer.types";
import { getTransferMessageLength, MIN_TRANSFER_COMMENT_LENGTH } from "../model/use-transfer-validation";

import { TransferMessageInput, TransferMessagePanel } from "./transfer-form.styles";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_c } from "@/services/localization/texts";

export function TransferMessageField() {
	const { t } = useBntTranslate();
	const id = useId();
	const {
		field: { ref, onChange, onBlur, value },
		fieldState: { error },
	} = useController<TTransferForm, "comment">({ name: "comment" });
	const { mountRef, rememberSelection, insertArt } = useCommentEditor({
		value,
		labelId: `${id}-label`,
		descriptionId: `${id}-hint`,
		isRequired: true,
		isInvalid: Boolean(error),
		onChange,
		onBlur,
		onEditorElement: ref,
	});
	const count = getTransferMessageLength(value);

	return (
		<Stack spacing={0.5}>
			<Typography id={`${id}-label`} variant="body2" fontWeight={700} sx={{ px: 0.5 }}>
				{t(texts_c.comment, { capitalize: true })}
			</Typography>
			<TransferMessagePanel hasError={Boolean(error)} spacing={0.5}>
				<TransferMessageInput ref={mountRef} />
				<Stack direction="row" justifyContent="flex-end">
					<CommentArtPicker disabled={false} onSelect={insertArt} onTriggerPointerDown={rememberSelection} />
				</Stack>
			</TransferMessagePanel>
			<Stack direction="row" justifyContent="space-between" gap={1} sx={{ px: 0.5 }}>
				<Typography id={`${id}-hint`} variant="caption" color={error ? "error" : "text.secondary"}>
					{error?.message ?? t(texts_c.comment_min_length, { min: MIN_TRANSFER_COMMENT_LENGTH })}
				</Typography>
				<Typography variant="caption" color="text.secondary" sx={{ fontVariantNumeric: "tabular-nums" }}>
					{count}
				</Typography>
			</Stack>
		</Stack>
	);
}
