import { cacheByArgProperty } from "@/shared/lib/rtk";

import { subscribeToNotifications } from "./subscribe-to-notifications";
import { bonutsApi } from "@/services/api/bonuts-api";

export type { SystemNotification } from "@/services/api/bonuts-api";

const notificationFeedTag = cacheByArgProperty("SystemNotificationFeed", "tenant");

const systemNotificationsApi = bonutsApi.enhanceEndpoints({
	addTagTypes: ["SystemNotificationFeed"],
	endpoints: {
		getSystemNotificationsUnread: {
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
						await dispatch(bonutsApi.util.getRunningQueryThunk("getSystemNotificationsUnread", args));
						if (isActive) {
							await dispatch(bonutsApi.endpoints.getSystemNotificationsUnread.initiate(args, { subscribe: false, forceRefetch: true }));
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
			async onQueryStarted({ tenant, id }, { dispatch, queryFulfilled }) {
				const args = { tenant };

				try {
					await queryFulfilled;
					const runningQuery = dispatch(bonutsApi.util.getRunningQueryThunk("getSystemNotificationsUnread", args));

					function removeNotification(isAfterRefresh: boolean) {
						dispatch(
							bonutsApi.util.updateQueryData("getSystemNotificationsUnread", args, (page) => {
								const index = page.data.findIndex((notification) => notification.id === id);
								if (index !== -1) page.data.splice(index, 1);
								if (index !== -1 || !isAfterRefresh) page.unread_count = Math.max(0, page.unread_count - 1);
							})
						);
					}

					removeNotification(false);
					// A GET started before the mutation may still contain this notification.
					if ((await runningQuery)?.isSuccess) removeNotification(true);
					dispatch(systemNotificationsApi.util.invalidateTags([...notificationFeedTag(undefined, undefined, args)]));
				} catch {
					// The mutation caller handles the error.
				}
			},
		},
		patchSystemNotificationsReadAll: {
			async onQueryStarted(args, { dispatch, queryFulfilled }) {
				try {
					await queryFulfilled;
					const runningQuery = dispatch(bonutsApi.util.getRunningQueryThunk("getSystemNotificationsUnread", args));

					function clearFeed() {
						dispatch(bonutsApi.util.updateQueryData("getSystemNotificationsUnread", args, () => ({ data: [], unread_count: 0, next_before_id: null })));
					}

					clearFeed();
					if ((await runningQuery)?.isSuccess) clearFeed();
					dispatch(systemNotificationsApi.util.invalidateTags([...notificationFeedTag(undefined, undefined, args)]));
				} catch {
					// The mutation caller handles the error.
				}
			},
		},
	},
});

export const { useGetSystemNotificationsUnreadQuery, useLazyGetSystemNotificationsUnreadQuery, usePatchSystemNotificationsByIdReadMutation, usePatchSystemNotificationsReadAllMutation } =
	systemNotificationsApi;
