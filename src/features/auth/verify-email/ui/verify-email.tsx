import { Alert, Button } from "@mui/material";

import { useVerifyEmail } from "../model/use-verify-email";

import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_i, texts_s } from "@/services/localization/texts";

export const VerifyEmail = () => {
	const { t } = useBntTranslate();
	const { email, sendConfirmation, isSending, isSent } = useVerifyEmail();
	if (!email) return null;

	return (
		<Alert severity="info">
			{t(isSent ? texts_i.invitation_confirmation_sent : texts_i.invitation_confirm_later, { email })}
			{!isSent && (
				<Button disabled={isSending} onClick={sendConfirmation}>
					{t(texts_s.send_confirmation_email)}
				</Button>
			)}
		</Alert>
	);
};
