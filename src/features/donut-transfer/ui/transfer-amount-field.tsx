import { useId } from "react";
import { useController } from "react-hook-form";
import { DonutSmallOutlined } from "@mui/icons-material";
import { Stack, Typography } from "@mui/material";

import type { TTransferForm } from "../model/transfer.types";

import { TransferAmountIcon, TransferAmountInput, TransferPanel } from "./transfer-form.styles";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_a, texts_d } from "@/services/localization/texts";

export function TransferAmountField({ maxAmount }: { maxAmount?: number }) {
	const { t } = useBntTranslate();
	const id = useId();
	const {
		field: { ref, ...field },
		fieldState: { error },
	} = useController<TTransferForm, "amount">({ name: "amount" });
	const range = maxAmount && maxAmount > 0 ? t(texts_a.allowed_amount_range, { min: 1, max: maxAmount }) : undefined;
	const hint = error?.message ?? range;

	return (
		<Stack spacing={0.5}>
			<TransferPanel direction="row" alignItems="center" spacing={1}>
				<TransferAmountIcon>
					<DonutSmallOutlined color="primary" sx={{ fontSize: 20 }} />
				</TransferAmountIcon>
				<Typography component="label" htmlFor={id} variant="body2" fontWeight={700} sx={{ flex: 1, overflowWrap: "anywhere" }}>
					{t(texts_d.donuts, { capitalize: true })}
				</Typography>
				<TransferAmountInput
					{...field}
					id={id}
					inputRef={ref}
					type="number"
					required
					error={Boolean(error)}
					slotProps={{ htmlInput: { min: 1, max: maxAmount, "aria-describedby": hint ? `${id}-hint` : undefined } }}
				/>
			</TransferPanel>
			{hint && (
				<Typography id={`${id}-hint`} variant="caption" color={error ? "error" : "text.secondary"} sx={{ px: 0.5 }}>
					{hint}
				</Typography>
			)}
		</Stack>
	);
}
