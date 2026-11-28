import { bonutsApi, type PostRequestsApiResponse } from "@/services/api/bonuts-api";

type TNotificationRequestResponse = { data: NonNullable<PostRequestsApiResponse["data"]>[number] };

// GET /requests/:id uses the same Rails serializer as POST /requests and is absent from Swagger.
const notificationTargetApi = bonutsApi.injectEndpoints({
	endpoints: (build) => ({
		getNotificationRequest: build.query<TNotificationRequestResponse, { id: number; tenant: string }>({
			query: ({ id, tenant }) => ({ url: `/requests/${id}`, params: { tenant } }),
		}),
	}),
});

export const { useGetNotificationRequestQuery } = notificationTargetApi;
