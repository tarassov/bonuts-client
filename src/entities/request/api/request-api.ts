import type { PostRequestsApiResponse } from "@/services/api/bonuts-api";
import { bonutsApi } from "@/services/api/bonuts-api";

type TGetRequestByIdResponse = { data: NonNullable<PostRequestsApiResponse["data"]>[number] };

// GET /requests/:id uses the same Rails serializer as POST /requests and is absent from Swagger.
const requestApi = bonutsApi.injectEndpoints({
	endpoints: (build) => ({
		getRequestById: build.query<TGetRequestByIdResponse, { id: number; tenant: string }>({
			query: ({ id, tenant }) => ({ url: `/requests/${id}`, params: { tenant } }),
		}),
	}),
});

export const { useGetRequestByIdQuery } = requestApi;
