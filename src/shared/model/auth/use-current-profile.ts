import { useMemo } from "react";

import { apiProfileAdaptor } from "services/adaptor/api-profile-adaptor";
import { useGetProfileQuery } from "services/api/bonuts-api";
import { useAppSelector } from "services/redux/store/store";

import { authTenantSelector } from "./auth-selector";

export const useCurrentProfile = () => {
	const authTenant = useAppSelector(authTenantSelector);
	const { currentData, error, isFetching } = useGetProfileQuery({ tenant: authTenant || undefined }, { skip: !authTenant });

	const profile = useMemo(() => apiProfileAdaptor(currentData), [currentData]);

	const currentRoles = useMemo(() => profile?.roles || [], [profile?.roles]);

	return { profile, currentRoles, isLoading: isFetching && !currentData, error, authTenant };
};
