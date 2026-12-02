import { useMemo } from "react";

import { apiProfileAdaptor } from "services/adaptor/api-profile-adaptor";
import { useGetProfilesByIdQuery } from "services/api/bonuts-api";

import { useProfile } from "@/entities/profile";

export const useEmployeeLoader = (id?: number | string | null) => {
	const { authTenant } = useProfile();
	const { currentData, error, isFetching } = useGetProfilesByIdQuery({
		id: id?.toString() || "",
		tenant: authTenant || undefined,
	});

	const employee = useMemo(() => apiProfileAdaptor(currentData), [currentData]);

	return { employee, isLoading: isFetching && !currentData, error };
};
