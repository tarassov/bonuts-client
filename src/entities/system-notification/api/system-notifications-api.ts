import { cacheByArgProperty } from "@/shared/lib/rtk";

import { subscribeToNotifications } from "./subscribe-to-notifications";
import { bonutsApi } from "@/services/api/bonuts-api";

export type { SystemNotification } from "@/services/api/bonuts-api";

const notificationFeedTag = cacheByArgProperty("SystemNotificationFeed", "tenant");

const systemNotificationsApi = bonutsApi.enhanceEndpoints({
	addTagTypes: ["SystemNotificationFeed"],
	endpoints: {
		getSystemNotifications: {
			providesTags: (result, error, args) => (args.beforeId === undefined ? notificationFeedTag(result, error, args) : []),
			// Release the tenant's socket when the last query subscriber leaves.
			keepUnusedDataFor: 0,
			async onCacheEntryAdded({ tenant, beforeId }, { dispatch, cacheEntryRemoved }) {
				if (beforeId !== undefined) return;

				let isActive = true;
				let isRefreshing = false;
				let isRefreshQueued = false;
				let refreshTimer: ReturnType<typeof setTimeout> | undefined;
				const args = { tenant };

				function queueRefresh() {
					if (!isActive || refreshTimer) return;
					if (isRefreshing) {
						isRefreshQueued = true;
						return;
					}
					refreshTimer = setTimeout(refresh, 150);
				}

				async function refresh() {
					refreshTimer = undefined;
					isRefreshing = true;
					try {
						await dispatch(bonutsApi.util.getRunningQueryThunk("getSystemNotifications", args));
						if (isActive) {
							await dispatch(bonutsApi.endpoints.getSystemNotifications.initiate(args, { subscribe: false, forceRefetch: true }));
						}
					} finally {
						isRefreshing = false;
						if (isRefreshQueued) {
							isRefreshQueued = false;
							queueRefresh();
						}
					}
				}

				const unsubscribe = subscribeToNotifications(tenant, queueRefresh);
				await cacheEntryRemoved;
				isActive = false;
				clearTimeout(refreshTimer);
				unsubscribe();
			},
		},
		patchSystemNotificationsByIdRead: {
			async onQueryStarted({ tenant }, { dispatch, queryFulfilled }) {
				try {
					const { data: response } = await queryFulfilled;
					const readNotification = response.data;

					dispatch(
						bonutsApi.util.updateQueryData("getSystemNotifications", { tenant }, (page) => {
							const index = page.data.findIndex((notification) => notification.id === readNotification.id);
							if (index !== -1) page.data[index] = readNotification;
						})
					);
					// A refetch would be deduplicated while the previous GET is still running.
					await dispatch(bonutsApi.util.getRunningQueryThunk("getSystemNotifications", { tenant }));
					dispatch(systemNotificationsApi.util.invalidateTags([...notificationFeedTag(undefined, undefined, { tenant })]));
				} catch {
					// The mutation caller handles the error.
				}
			},
		},
	},
});

export const { useGetSystemNotificationsQuery, useLazyGetSystemNotificationsQuery, usePatchSystemNotificationsByIdReadMutation } = systemNotificationsApi;
