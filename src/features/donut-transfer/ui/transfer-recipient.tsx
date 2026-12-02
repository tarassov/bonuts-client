import { ArrowBackRounded } from "@mui/icons-material";
import { IconButton, Stack, Typography } from "@mui/material";

import { ProfileAvatar } from "@/shared/ui/profile-avatar";

import type { TTransferRecipient } from "../model/transfer.types";

import { TransferPanel } from "./transfer-form.styles";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_b, texts_n, texts_s } from "@/services/localization/texts";

export function TransferRecipient({ recipient, onBack }: { recipient: TTransferRecipient; onBack?: VoidFunction }) {
	const { t } = useBntTranslate();
	const name = recipient.name || t(texts_n.no_name);

	return (
		<TransferPanel direction="row" alignItems="center" spacing={1}>
			{onBack && (
				<IconButton aria-label={t(texts_b.back, { capitalize: true })} onClick={onBack} sx={{ width: 44, height: 44, flexShrink: 0 }}>
					<ArrowBackRounded fontSize="small" />
				</IconButton>
			)}
			<ProfileAvatar avatarUrl={recipient.avatarUrl} name={name} />
			<Stack sx={{ minWidth: 0, overflowWrap: "anywhere" }}>
				<Typography variant="caption" color="text.secondary">
					{t(texts_s.sending_to, { capitalize: true })}
				</Typography>
				<Typography variant="body2" fontWeight={700}>
					{name}
				</Typography>
				{recipient.position && (
					<Typography variant="caption" color="text.secondary">
						{recipient.position}
					</Typography>
				)}
			</Stack>
		</TransferPanel>
	);
}
