import { TenantList } from "components/tenant/tenant-list";
import { UserTenantCard } from "components/tenant/user-tenant-list/user-tenant-card";
import { Modules } from "constants/modules";
import { useBntTranslate } from "hooks/use-bnt-translate";
import { texts_m } from "services/localization/texts";

import { useLoader } from "@/shared/ui/loader";

import { useTenantsLoaderList } from "logic/hooks/tenant/use-tenants-loader-list";

export const UserTenantsList = () => {
	const { objects, isLoading } = useTenantsLoaderList();
	const { t } = useBntTranslate();
	useLoader(Modules.MyTenants, isLoading);
	if (!objects?.length) return null;
	return (
		<TenantList title={t(texts_m.my_teams, { capitalize: true })}>
			{objects.map((tenant) => (
				<UserTenantCard key={tenant.id} tenant={tenant} />
			))}
		</TenantList>
	);
};
