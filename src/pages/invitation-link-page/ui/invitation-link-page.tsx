import { Link, useParams } from "react-router-dom";
import { Button, CircularProgress, Typography } from "@mui/material";

import { BntRoutes } from "@/shared/config/routes";
import { useAuth } from "@/shared/model/auth";
import { WelcomeLayout, WelcomePanel } from "@/shared/ui/welcome";

import { InvitationCard } from "@/features/invitation/accept";

import { LoginWidget } from "@/widgets/login";

import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { routesPath } from "@/routes/config/routes-path";
import { apiInvitationsAdaptor } from "@/services/adaptor/api-invitation-adaptor";
import { useGetInvitationsResolveQuery } from "@/services/api/bonuts-api";
import { useGetInvitationsMyQuery } from "@/services/api/extended/invitations-api";
import { texts_b, texts_i } from "@/services/localization/texts";

export const InvitationLinkPage = () => {
	const { token = "" } = useParams();
	const { auth, signOut, isSigningOut } = useAuth();
	const { t } = useBntTranslate();
	const resolved = useGetInvitationsResolveQuery({ token }, { skip: !auth.isAuthenticated, refetchOnMountOrArgChange: true });
	const id = resolved.currentData?.data.id;
	const invitations = useGetInvitationsMyQuery(undefined, { skip: !auth.isAuthenticated || !id, refetchOnMountOrArgChange: true });

	if (!auth.isAuthenticated) return <LoginWidget invitation />;
	const invitation = invitations.currentData && apiInvitationsAdaptor(invitations.currentData).find((item) => item.id === id);
	return (
		<WelcomeLayout>
			<WelcomePanel>
				<Typography component="h1" variant="h6" fontWeight={800}>
					{t(texts_i.invitation_received, { capitalize: true })}
				</Typography>
				{resolved.isFetching || invitations.isFetching ? (
					<CircularProgress />
				) : invitation && !resolved.isError && !invitations.isError ? (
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
	);
};
