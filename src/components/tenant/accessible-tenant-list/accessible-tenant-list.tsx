import { AccessibleTenantCard } from "components/tenant/accessible-tenant-list/accessible-tenant-card";
import { TenantList } from "components/tenant/tenant-list";
import { Modules } from "constants/modules";
import { useBntTranslate } from "hooks/use-bnt-translate";
import { texts_t } from "services/localization/texts";

import { useLoader } from "@/shared/ui/loader";

import { useAccessibleTenantsLoaderList } from "logic/hooks/tenant/use-accessible-tenants-loader-list";

export const AccessibleTenantList = () => {
	const { objects, isLoading } = useAccessibleTenantsLoaderList();
	const { t } = useBntTranslate();
	useLoader(Modules.AccessibleTenants, isLoading);
	if (!objects?.length) return null;
	return (
		<TenantList title={t(texts_t.teams_you_can_join, { capitalize: true })}>
			{objects.map((tenant) => (
				<AccessibleTenantCard key={tenant.id} tenant={tenant} />
			))}
		</TenantList>
	);
};
