import { AutoAwesomeOutlined, Close } from "@mui/icons-material";
import { Button, IconButton, Stack, Typography } from "@mui/material";

import { TransferAiDraftPanel } from "./transfer-form.styles";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_c, texts_g, texts_u, texts_v } from "@/services/localization/texts";

interface ITransferAiDraftProps {
	draft: string;
	isLoading: boolean;
	isUnavailable: boolean;
	onInsert: VoidFunction;
	onRetry: VoidFunction;
	onDismiss: VoidFunction;
}

export function TransferAiDraft({ draft, isLoading, isUnavailable, onInsert, onRetry, onDismiss }: ITransferAiDraftProps) {
	const { t } = useBntTranslate();

	return (
		<TransferAiDraftPanel spacing={1}>
			<Stack direction="row" alignItems="center" justifyContent="space-between" gap={1}>
				<Stack direction="row" alignItems="center" gap={0.75} color="primary.dark">
					<AutoAwesomeOutlined fontSize="small" aria-hidden />
					<Typography variant="body2" fontWeight={700}>
						{t(texts_v.variant_from_ai)}
					</Typography>
				</Stack>
				<IconButton type="button" size="small" aria-label={t(texts_c.close, { capitalize: true })} onClick={onDismiss} disabled={isLoading}>
					<Close fontSize="small" />
				</IconButton>
			</Stack>
			<Typography variant="body2" role="status" sx={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
				{draft}
			</Typography>
			<Stack direction="row" justifyContent="space-between" flexWrap="wrap" gap={1}>
				<Button type="button" size="small" onClick={onRetry} disabled={isLoading || isUnavailable}>
					{t(isLoading ? texts_g.generating_thank_you_draft : texts_g.generate_another_draft)}
				</Button>
				<Button type="button" size="small" variant="outlined" onClick={onInsert} disabled={isLoading}>
					{t(texts_u.use_thank_you_draft)}
				</Button>
			</Stack>
		</TransferAiDraftPanel>
	);
}
