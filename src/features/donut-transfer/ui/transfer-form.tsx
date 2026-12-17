import { type FC, useMemo } from "react";
import { Grid2 as Grid, Stack } from "@mui/material";

import { useAuthTenant, useCurrentProfile } from "@/shared/model/auth";
import { BntForm, SubmitButtonVariant } from "@/shared/ui/form";

import type { TTransferForm, TTransferRecipient } from "../model/transfer.types";
import { useTransferValidation } from "../model/use-transfer-validation";

import { TransferAmountField } from "./transfer-amount-field";
import { TransferMessageField } from "./transfer-message-field";
import { TransferRecipient } from "./transfer-recipient";
import { yupResolver } from "@hookform/resolvers/yup";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { useAccountBalanceLoader } from "@/logic/hooks/account/use-account-balance-loader";
import { useTransfer } from "@/logic/hooks/operation/use-transfer";
import { texts_g } from "@/services/localization/texts";

type TTransferFormProps = {
	id: number;
	recipient?: TTransferRecipient;
	onBack?: VoidFunction;
	onCancel?: VoidFunction;
	onSuccess?: VoidFunction;
	onError?: (message?: string) => void;
};

export const TransferForm: FC<TTransferFormProps> = ({ id, recipient, onBack, onCancel, onSuccess, onError }) => {
	const { profile } = useCurrentProfile();
	const tenant = useAuthTenant();

	const { account } = useAccountBalanceLoader(profile?.distrib_account?.id);
	const { transferMyDonuts } = useTransfer();
	const { t } = useBntTranslate();
	const { formSchema } = useTransferValidation(account?.balance);
	const onSubmit = (args: TTransferForm, handleFormError?: (message?: string) => void) => {
		const { amount, comment } = args;
		const handleTransferError = (message?: string) => {
			handleFormError?.(message);
			onError?.(message);
		};

		transferMyDonuts({ amount, comment, ids: [id] }, { onSuccess, onError: handleTransferError });
	};

	const initialValues = useMemo(() => {
		return {
			amount: 1,
			comment: "",
		};
	}, []);

	return (
		<Stack spacing={2}>
			{recipient && <TransferRecipient recipient={recipient} onBack={onBack} />}
			<BntForm
				formId="transfer-donuts"
				onSubmit={onSubmit}
				onCancel={onCancel}
				resolver={yupResolver(formSchema)}
				submitCaption={t(texts_g.give_donuts)}
				submitButtonVariant={SubmitButtonVariant.contained}
				isSubmitDisabled={!account || account.balance < 1}
				isSubmitDisabledWhenInvalid
				isSubmitAlwaysVisible
				validationMode="all"
				hasInitial
				initialValues={initialValues}
			>
				<Grid size={12}>
					<TransferAmountField maxAmount={account?.balance} />
				</Grid>
				<Grid size={12}>
					<TransferMessageField key={JSON.stringify([tenant, id])} recipientId={id} />
				</Grid>
			</BntForm>
		</Stack>
	);
};
