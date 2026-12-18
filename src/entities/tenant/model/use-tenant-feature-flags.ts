import { useAuthTenant } from "@/shared/model/auth";

import type { TenantFeatureFlag } from "./tenant-feature-flag";
import { useGetTenantCurrentQuery } from "@/services/api/bonuts-api";

export const useTenantFeatureFlags = (flag: TenantFeatureFlag): { hasFeatureFlag: boolean; isLoading: boolean } => {
	const tenant = useAuthTenant();
	const { currentData, isLoading } = useGetTenantCurrentQuery({ tenant: tenant || undefined }, { skip: !tenant });
	const hasFeatureFlag = currentData?.data?.attributes.feature_flags?.includes(flag) ?? false;

	return { hasFeatureFlag, isLoading };
};
