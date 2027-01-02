import type { FC } from "react";

import { TenantCard } from "components/tenant/tenant-card/tenant-card";
import { useBntTranslate } from "hooks/use-bnt-translate";
import { texts_b, texts_c } from "services/localization/texts";

import { useAuth } from "@/shared/model/auth";

import type { TTenant } from "@/types/model/tenant";

export const UserTenantCard: FC<{ tenant: TTenant }> = ({ tenant }) => {
	const { t } = useBntTranslate();
	const { auth, setTenant } = useAuth();
	const isCurrentTeam = auth.tenant === tenant.name;

	return (
		<TenantCard
			tenant={tenant}
			isSwitchAction={!isCurrentTeam && !tenant.deactivated}
			currentTeamLabel={isCurrentTeam && !tenant.deactivated ? t(texts_c.current_team, { capitalize: true }) : undefined}
			errorText={tenant.deactivated ? t(texts_b.blocked, { capitalize: true }) : undefined}
			onSubmitActionClick={() => setTenant(tenant.name)}
		/>
	);
};
