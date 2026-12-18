import { useId } from "react";
import { useController } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { AutoAwesomeOutlined, Undo } from "@mui/icons-material";
import { Alert, Button, Stack, Typography } from "@mui/material";

import { useAuthTenant } from "@/shared/model/auth";

import { CommentArtPicker, useCommentEditor } from "@/entities/event";
import { TenantFeatureFlag, useTenantFeatureFlags } from "@/entities/tenant";

import type { TTransferForm } from "../model/transfer.types";
import { useTransferAiDraft } from "../model/use-transfer-ai-draft";
import { getTransferMessageLength, MIN_TRANSFER_COMMENT_LENGTH } from "../model/use-transfer-validation";

import { TransferAiDraft } from "./transfer-ai-draft";
import { TransferMessageInput, TransferMessagePanel, TransferMessagePlaceholder } from "./transfer-form.styles";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_a, texts_c, texts_f, texts_g, texts_r, texts_w, texts_y } from "@/services/localization/texts";

interface ITransferMessageFieldProps {
	recipientId: number;
}

export function TransferMessageField({ recipientId }: ITransferMessageFieldProps) {
	const { t } = useBntTranslate();
	const { i18n } = useTranslation();
	const id = useId();
	const tenant = useAuthTenant();
	const { hasFeatureFlag: hasAiSupport } = useTenantFeatureFlags(TenantFeatureFlag.AiSupport);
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
	const ai = useTransferAiDraft(hasAiSupport ? tenant : undefined, recipientId, value, onChange);
	const isComposingForAi = Boolean(hasAiSupport && ai.isHelpOpen && !ai.draft && !ai.canRestore);

	const focusEditor = () => mountRef.current?.querySelector<HTMLElement>('[role="textbox"]')?.focus();

	const handleOpenHelp = () => {
		ai.openHelp();
		focusEditor();
	};

	const handleInsertDraft = () => {
		ai.insertDraft();
		focusEditor();
	};

	const handleRestoreMessage = () => {
		ai.restoreMessage();
		focusEditor();
	};

	return (
		<Stack spacing={0.5}>
			<Typography id={`${id}-label`} variant="body2" fontWeight={700} sx={{ px: 0.5 }}>
				{t(texts_c.comment, { capitalize: true })}
			</Typography>
			<TransferMessagePanel hasError={Boolean(error)} isComposingForAi={isComposingForAi} spacing={0.5}>
				<TransferMessageInput>
					<div ref={mountRef} />
					{hasAiSupport && !value && <TransferMessagePlaceholder aria-hidden>{t(texts_w.what_are_you_thanking_for)}</TransferMessagePlaceholder>}
				</TransferMessageInput>
				<Stack direction="row" alignItems="center" justifyContent={hasAiSupport ? "space-between" : "flex-end"} gap={0.5}>
					{hasAiSupport &&
						(ai.draft ? (
							<Typography variant="caption" color="text.secondary">
								{t(texts_y.your_text)}
							</Typography>
						) : ai.canRestore ? (
							<Button type="button" size="small" startIcon={<Undo />} onClick={handleRestoreMessage}>
								{t(texts_r.restore_my_text)}
							</Button>
						) : (
							<Button
								type="button"
								size="small"
								variant={isComposingForAi ? "outlined" : "text"}
								startIcon={<AutoAwesomeOutlined />}
								disabled={ai.isLoading || ai.isUnavailable}
								onClick={ai.isHelpOpen ? ai.requestDraft : handleOpenHelp}
							>
								{t(ai.isLoading ? texts_g.generating_thank_you_draft : ai.isHelpOpen ? texts_g.generate_thank_you_draft : texts_a.ai_writing_help)}
							</Button>
						))}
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
			{isComposingForAi && (
				<Typography variant="caption" color="text.secondary" sx={{ px: 0.5 }}>
					{t(texts_f.few_words_for_ai)}
				</Typography>
			)}
			{hasAiSupport && ai.error && (
				<Alert severity={ai.isRateLimited ? "info" : "warning"}>
					{ai.quotaReset
						? t(texts_a.ai_draft_limit_resets, { date: ai.quotaReset.toLocaleString(i18n.language, { dateStyle: "medium", timeStyle: "short" }) })
						: t(ai.isUnavailable ? texts_a.ai_drafts_unavailable : ai.isRateLimited ? texts_a.ai_draft_limit_reached : texts_g.generation_failed)}
				</Alert>
			)}
			{hasAiSupport && ai.draft && (
				<TransferAiDraft draft={ai.draft} isLoading={ai.isLoading} isUnavailable={ai.isUnavailable} onInsert={handleInsertDraft} onRetry={ai.requestDraft} onDismiss={ai.dismissDraft} />
			)}
		</Stack>
	);
}
