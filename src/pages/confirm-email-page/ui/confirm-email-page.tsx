import { useParams } from "react-router-dom";
import { Alert, Box, CircularProgress, Stack, Typography } from "@mui/material";

import { AuthPageCard, AuthSubmitButton } from "@/shared/ui/auth";
import { BonutsWordmarkSvg } from "@/shared/ui/icons";

import styles from "./confirm-email-page.module.scss";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { useProjectNavigate } from "@/hooks/use-project-navigate";
import { useConfirmEmail } from "@/logic/hooks/auth/use-confirm-email";
import { texts_c, texts_e, texts_i, texts_l, texts_r, texts_s } from "@/services/localization/texts";

export const ConfirmEmailPage = () => {
	const { token } = useParams();
	const { email, confirm, retryLookup, isLoading, isConfirming, isLookupFailed, confirmationError } = useConfirmEmail(token);
	const { navigateToLogin } = useProjectNavigate();
	const { t } = useBntTranslate();

	return (
		<Box
			className={styles.page}
			sx={(theme) => ({
				background:
					theme.palette.mode === "dark"
						? `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`
						: `linear-gradient(180deg, ${theme.palette.neutral.light} 0%, ${theme.palette.common.white} 100%)`,
			})}
		>
			<AuthPageCard elevation={0}>
				<Stack spacing={3} alignItems="center" textAlign="center" aria-busy={isLoading || isConfirming}>
					<BonutsWordmarkSvg className={styles.wordmark} aria-hidden="true" />
					{isLoading ? (
						<CircularProgress size={24} aria-label={t(texts_l.loading)} />
					) : isLookupFailed ? (
						<>
							<Typography component="h1" variant="h5" fontWeight={700}>
								{t(texts_c.connection_error, { capitalize: true })}
							</Typography>
							<AuthSubmitButton type="button" variant="contained" fullWidth size="large" onClick={retryLookup}>
								{t(texts_r.retry)}
							</AuthSubmitButton>
						</>
					) : email ? (
						<>
							<Stack spacing={1} className={styles.details}>
								<Typography component="h1" variant="h5" fontWeight={700}>
									{t(texts_c.confirm_email, { capitalize: true })}
								</Typography>
								<Typography color="text.secondary">
									<bdi>{email}</bdi>
								</Typography>
							</Stack>
							{confirmationError && <Alert severity="error">{confirmationError}</Alert>}
							<AuthSubmitButton
								type="button"
								variant="contained"
								fullWidth
								size="large"
								disabled={isConfirming}
								endIcon={isConfirming ? <CircularProgress size={18} color="inherit" /> : undefined}
								onClick={confirm}
							>
								{t(texts_c.confirm_email, { capitalize: true })}
							</AuthSubmitButton>
						</>
					) : (
						<>
							<Stack spacing={1}>
								<Typography component="h1" variant="h5" fontWeight={700}>
									{t(texts_i.invalid_confirmation_link, { capitalize: true })}
								</Typography>
								<Typography variant="body2" color="text.secondary">
									{t(texts_e.email_confirmation_link_unavailable)}
								</Typography>
							</Stack>
							<AuthSubmitButton type="button" variant="contained" fullWidth size="large" onClick={navigateToLogin}>
								{t(texts_s.sign_in, { capitalize: true })}
							</AuthSubmitButton>
						</>
					)}
				</Stack>
			</AuthPageCard>
		</Box>
	);
};
