import { useEffect, useRef, useState } from "react";

import { subscribeToNotifications } from "../api/subscribe-to-notifications";

import { bonutsApi, type SystemNotification, useGetSystemNotificationsQuery, usePatchSystemNotificationsByIdReadMutation } from "@/services/api/bonuts-api";
import { useAppDispatch } from "@/services/redux/store/store";

function mergeRows(...groups: SystemNotification[][]): SystemNotification[] {
	return [...new Map(groups.flat().map((row) => [row.id, row])).values()].sort((first, second) => second.id - first.id);
}

export function useSystemNotifications(tenant: string) {
	const dispatch = useAppDispatch();
	const { currentData: firstPage, isError, isFetching, refetch } = useGetSystemNotificationsQuery({ tenant }, { pollingInterval: 60000, refetchOnMountOrArgChange: true });
	const [fetchPage] = bonutsApi.endpoints.getSystemNotifications.useLazyQuery();
	const [markRead] = usePatchSystemNotificationsByIdReadMutation();
	const [olderPage, setOlderPage] = useState<{ rows: SystemNotification[]; next: number | null }>();
	const [isLoadingMore, setIsLoadingMore] = useState(false);
	const [hasPageError, setHasPageError] = useState(false);
	const [hasReadError, setHasReadError] = useState(false);
	const [pendingReads, setPendingReads] = useState<number[]>([]);
	const pendingReadIds = useRef(new Set<number>());
	const latestFirstPage = useRef(firstPage);
	const queueRefresh = useRef<VoidFunction | null>(null);
	const pageRequest = useRef<ReturnType<typeof fetchPage> | null>(null);
	const next = olderPage ? olderPage.next : firstPage?.next_before_id;
	const rows = mergeRows(olderPage?.rows ?? [], firstPage?.data ?? []);

	useEffect(() => {
		let isActive = true;
		let isRefreshing = false;
		let isRefreshQueued = false;
		let refreshTimer: ReturnType<typeof setTimeout> | undefined;
		const refresh = () => {
			if (!isActive || refreshTimer) return;
			if (isRefreshing) {
				isRefreshQueued = true;
				return;
			}
			refreshTimer = setTimeout(() => {
				refreshTimer = undefined;
				isRefreshing = true;
				refetch().finally(() => {
					isRefreshing = false;
					if (isRefreshQueued) {
						isRefreshQueued = false;
						refresh();
					}
				});
			}, 150);
		};
		queueRefresh.current = refresh;
		const unsubscribe = subscribeToNotifications(tenant, refresh);

		return () => {
			isActive = false;
			clearTimeout(refreshTimer);
			unsubscribe();
			pageRequest.current?.abort();
		};
	}, [refetch, tenant]);

	useEffect(() => {
		const previous = latestFirstPage.current;
		latestFirstPage.current = firstPage;
		if (!previous?.data.length || !firstPage?.data.length || previous === firstPage) return;

		const oldestId = firstPage.data.at(-1)?.id ?? 0;
		if (oldestId > previous.data[0].id) {
			pageRequest.current?.abort();
			pageRequest.current = null;
			setIsLoadingMore(false);
			setHasPageError(false);
			setOlderPage(undefined);
			return;
		}

		setOlderPage(
			(page) =>
				page && {
					...page,
					rows: mergeRows(
						page.rows,
						previous.data.filter((row) => row.id < oldestId)
					),
				}
		);
	}, [firstPage]);

	async function loadMore() {
		if (!next || pageRequest.current) return;

		setHasPageError(false);
		setIsLoadingMore(true);
		const firstRows = firstPage?.data ?? [];
		const request = fetchPage({ tenant, beforeId: next });
		pageRequest.current = request;

		try {
			const page = await request.unwrap();
			if (pageRequest.current !== request) return;
			setOlderPage((previous) => ({
				rows: mergeRows(page.data, previous?.rows ?? firstRows),
				next: page.next_before_id,
			}));
		} catch {
			if (pageRequest.current === request) setHasPageError(true);
		} finally {
			if (pageRequest.current === request) {
				pageRequest.current = null;
				setIsLoadingMore(false);
			}
		}
	}

	async function markAsRead(id: number) {
		if (pendingReadIds.current.has(id)) return;

		pendingReadIds.current.add(id);
		setPendingReads([...pendingReadIds.current]);
		setHasReadError(false);

		try {
			const { data: readRow } = await markRead({ tenant, id }).unwrap();
			dispatch(
				bonutsApi.util.updateQueryData("getSystemNotifications", { tenant }, (page) => {
					const index = page.data.findIndex((row) => row.id === id);
					if (index !== -1) page.data[index] = readRow;
				})
			);
			setOlderPage((page) => page && { ...page, rows: page.rows.map((row) => (row.id === id ? readRow : row)) });
			queueRefresh.current?.();
		} catch {
			setHasReadError(true);
		} finally {
			pendingReadIds.current.delete(id);
			setPendingReads([...pendingReadIds.current]);
		}
	}

	return {
		rows,
		unreadCount: firstPage?.unread_count ?? 0,
		isLoading: isFetching && !firstPage,
		hasFeedError: isError && !firstPage,
		hasPageError,
		hasReadError,
		isLoadingMore,
		hasMore: Boolean(next),
		pendingReads,
		loadMore,
		markAsRead,
		refetch,
	};
}
