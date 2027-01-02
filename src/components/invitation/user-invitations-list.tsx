import { InvitationCard } from "components/invitation/invitation-card";
import { TenantList } from "components/tenant/tenant-list";
import { Modules } from "constants/modules";
import { useBntTranslate } from "hooks/use-bnt-translate";
import { texts_i } from "services/localization/texts";

import { useLoader } from "@/shared/ui/loader";

import { useInvitationLoaderList } from "logic/hooks/invitation/use-invitation-loader-list";

export const UserInvitationsList = () => {
	const { objects, isLoading } = useInvitationLoaderList();
	const { t } = useBntTranslate();
	useLoader(Modules.MyInvitations, isLoading);
	if (!objects?.length) return null;
	return (
		<TenantList title={t(texts_i.invitations, { capitalize: true })}>
			{objects.map((invitation) => (
				<InvitationCard key={invitation.id} invitation={invitation} />
			))}
		</TenantList>
	);
};
