import { useAppSelector } from "services/redux/store/store";

import { authTenantSelector } from "@/shared/model/auth";

import { useGetEventsByIdQuery } from "../api/events-api";
import { apiEventToPost } from "../lib/api-events-to-posts";

export const useEventLoader = (id?: number | string | null) => {
	const authTenant = useAppSelector(authTenantSelector);
	const { currentData, error, isLoading, isFetching, refetch } = useGetEventsByIdQuery(
		{
			id: id?.toString() || "",
			tenant: authTenant || undefined,
		},
		{ skip: !id, refetchOnMountOrArgChange: true }
	);

	const post = currentData ? apiEventToPost(currentData) : undefined;
	return { post, isLoading, isFetching, error, refetch };
};
