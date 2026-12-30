import { Link, useParams } from "react-router-dom";
import { Button, CircularProgress, Typography } from "@mui/material";

import { BntRoutes } from "@/shared/config/routes";
import { WelcomeLayout, WelcomePanel } from "@/shared/ui/welcome";

import { InvitationCard } from "@/features/invitation/accept";
import { InvitationActivation } from "@/features/invitation/activate";

import { LoginWidget } from "@/widgets/login";

import { useInvitationLinkPage } from "../model/use-invitation-link-page";

import styles from "./invitation-link-page.module.scss";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { routesPath } from "@/routes/config/routes-path";
import { texts_b, texts_i } from "@/services/localization/texts";

export const InvitationLinkPage = () => {
	const { token = "" } = useParams();
	const { t } = useBntTranslate();
	const { auth, signOut, isSigningOut, canActivate, isLoading, invitation } = useInvitationLinkPage(token);
	if (!auth.isAuthenticated) {
		if (isLoading) {
			return (
				<main className={styles.frame}>
					<CircularProgress sx={{ justifySelf: "center" }} />
				</main>
			);
		}
		if (canActivate) return <InvitationActivation key={token} token={token} />;
		return <LoginWidget invitation />;
	}
	return (
		<div className={styles.frame}>
			<WelcomeLayout>
				<WelcomePanel>
					<Typography component="h1" variant="h6" fontWeight={800}>
						{t(texts_i.invitation_received, { capitalize: true })}
					</Typography>
					{isLoading ? (
						<CircularProgress sx={{ justifySelf: "center" }} />
					) : invitation ? (
						<InvitationCard invitation={invitation} />
					) : (
						<>
							<Typography role="alert">{t(texts_i.invitation_unavailable)}</Typography>
							<Typography sx={{ overflowWrap: "anywhere" }}>{t(texts_i.invitation_current_account, { email: auth.email })}</Typography>
							<Button variant="contained" disabled={isSigningOut} onClick={() => signOut({ stayOnPage: true })}>
								{t(texts_i.invitation_switch_account)}
							</Button>
						</>
					)}
					<Button component={Link} to={routesPath[BntRoutes.Dashboard]}>
						{t(texts_b.back, { capitalize: true })}
					</Button>
				</WelcomePanel>
			</WelcomeLayout>
		</div>
	);
};
