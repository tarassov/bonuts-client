import { useForm } from "react-hook-form";
import { Stack, Typography } from "@mui/material";

import { AuthPageCard, AuthSubmitButton, AuthTextField } from "@/shared/ui/auth";
import { BonutsWordmarkSvg as BonutsWordmark } from "@/shared/ui/icons";

import { useInvitationActivation } from "../model/use-invitation-activation";

import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_i, texts_p } from "@/services/localization/texts";
import type { PasswordSetFields } from "@/types/form/password-set";

export const InvitationActivation = ({ token }: { token: string }) => {
	const { t } = useBntTranslate();
	const { activatePassword, isLoading, isUnavailable } = useInvitationActivation(token);
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<PasswordSetFields>();
	const submit = handleSubmit(({ password }) => activatePassword(password));

	return (
		<Stack component="main" minHeight="100%" justifyContent="center" alignItems="center" padding={2}>
			<AuthPageCard elevation={0}>
				<Stack component="form" onSubmit={submit} spacing={3} noValidate>
					<Stack alignItems="center" textAlign="center" spacing={2}>
						<BonutsWordmark style={{ width: 128, height: 50 }} />
						<Typography component="h1" variant="h5" fontWeight={700}>
							{t(texts_i.invitation_activate_title)}
						</Typography>
						<Typography variant="body2" color="text.secondary">
							{t(texts_i.invitation_activate_hint)}
						</Typography>
					</Stack>
					<AuthTextField
						{...register("password", {
							required: t(texts_p.password_is_required),
							validate: (value) => (value.trim().length > 0 && Array.from(value).length >= 8 && new TextEncoder().encode(value).length <= 72) || t(texts_i.invitation_password_rule),
						})}
						label={t(texts_p.password, { capitalize: true })}
						type="password"
						autoComplete="new-password"
						variant="standard"
						required
						error={!!errors.password}
						helperText={errors.password?.message ?? t(texts_i.invitation_password_rule)}
					/>
					<AuthTextField
						{...register("passwordRepeat", {
							required: t(texts_p.password_confirm_is_required),
							validate: (value, fields) => value === fields.password || t(texts_p.passwords_do_not_match),
						})}
						label={t(texts_p.password_repeat, { capitalize: true })}
						type="password"
						autoComplete="new-password"
						variant="standard"
						required
						error={!!errors.passwordRepeat}
						helperText={errors.passwordRepeat?.message}
					/>
					{isUnavailable && <Typography role="alert">{t(texts_i.invitation_unavailable)}</Typography>}
					<AuthSubmitButton type="submit" variant="contained" disabled={isLoading}>
						{t(texts_i.invitation_activate_submit)}
					</AuthSubmitButton>
				</Stack>
			</AuthPageCard>
		</Stack>
	);
};
