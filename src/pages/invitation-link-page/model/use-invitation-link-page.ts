import { useAuth } from "@/shared/model/auth";

import { apiInvitationsAdaptor } from "@/services/adaptor/api-invitation-adaptor";
import { useGetInvitationsActivationQuery, useGetInvitationsResolveQuery } from "@/services/api/bonuts-api";
import { useGetInvitationsMyQuery } from "@/services/api/extended/invitations-api";

export const useInvitationLinkPage = (token: string) => {
	const { auth, signOut, isSigningOut } = useAuth();
	const activation = useGetInvitationsActivationQuery({ token }, { skip: auth.isAuthenticated, refetchOnMountOrArgChange: true });
	const resolved = useGetInvitationsResolveQuery({ token }, { skip: !auth.isAuthenticated, refetchOnMountOrArgChange: true });
	const id = resolved.currentData?.data.id;
	const invitations = useGetInvitationsMyQuery(undefined, { skip: !auth.isAuthenticated || !id, refetchOnMountOrArgChange: true });

	const invitation = !resolved.isError && !invitations.isError && invitations.currentData && apiInvitationsAdaptor(invitations.currentData).find((item) => item.id === id);
	const canActivate = activation.currentData?.data.can_activate && !activation.isError;
	const isLoading = auth.isAuthenticated ? resolved.isFetching || invitations.isFetching : activation.isFetching;
	return { auth, signOut, isSigningOut, canActivate, isLoading, invitation };
};
