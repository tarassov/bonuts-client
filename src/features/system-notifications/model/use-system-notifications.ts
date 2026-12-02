import { useEffect, useRef, useState } from "react";

import {
	type SystemNotification,
	useGetSystemNotificationsUnreadQuery,
	useLazyGetSystemNotificationsUnreadQuery,
	usePatchSystemNotificationsByIdReadMutation,
	usePatchSystemNotificationsReadAllMutation,
} from "@/entities/system-notification";

interface IOlderPage {
	rows: SystemNotification[];
	next: number | null;
	refreshedAt: number | undefined;
}

function mergeRows(...groups: SystemNotification[][]): SystemNotification[] {
	return [...new Map(groups.flat().map((row) => [row.id, row])).values()].sort((first, second) => second.id - first.id);
}

export function useSystemNotifications(tenant: string, isOpen: boolean) {
	const { currentData: firstPage, fulfilledTimeStamp, isError, isFetching, refetch } = useGetSystemNotificationsUnreadQuery({ tenant }, { pollingInterval: 60000, refetchOnMountOrArgChange: true });
	const [fetchPage] = useLazyGetSystemNotificationsUnreadQuery();
	const [refreshPage] = useLazyGetSystemNotificationsUnreadQuery();
	const [markRead] = usePatchSystemNotificationsByIdReadMutation();
	const [markAllRead, { isLoading: isMarkingAllRead }] = usePatchSystemNotificationsReadAllMutation();
	const [olderPage, setOlderPage] = useState<IOlderPage>();
	const [isLoadingMore, setIsLoadingMore] = useState(false);
	const [hasPageError, setHasPageError] = useState(false);
	const [hasReadError, setHasReadError] = useState(false);
	const [hasReadAllError, setHasReadAllError] = useState(false);
	const isReadAllPending = useRef(false);
	const [pendingReads, setPendingReads] = useState<number[]>([]);
	const pendingReadIds = useRef(new Set<number>());
	const pageRequest = useRef<ReturnType<typeof fetchPage> | null>(null);
	const next = olderPage ? olderPage.next : firstPage?.next_before_id;
	const rows = mergeRows(olderPage?.rows ?? [], firstPage?.data ?? []);

	useEffect(() => {
		return () => {
			pageRequest.current?.abort();
		};
	}, []);

	useEffect(() => {
		if (!isOpen || !firstPage || !olderPage || isLoadingMore || olderPage.refreshedAt === fulfilledTimeStamp) return;

		const oldestLoadedId = olderPage.rows.at(-1)?.id;
		const { data: firstRows, next_before_id: firstCursor } = firstPage;
		let isActive = true;

		async function refreshOlderPages() {
			let nextCursor = firstCursor;
			const refreshedRows: SystemNotification[] = [];

			try {
				// Start at the fresh cursor so rows displaced by new arrivals are refreshed too.
				while (nextCursor && oldestLoadedId !== undefined && nextCursor > oldestLoadedId) {
					const request = refreshPage({ tenant, beforeId: nextCursor });
					// biome-ignore lint/performance/noAwaitInLoops: Each response provides the next cursor.
					const page = await request.unwrap();
					if (!isActive) return;

					refreshedRows.push(...page.data);
					if (page.next_before_id !== null && page.next_before_id >= nextCursor) return;
					nextCursor = page.next_before_id;
				}

				setOlderPage((current) => (current === olderPage ? { rows: mergeRows(refreshedRows, firstRows), next: nextCursor, refreshedAt: fulfilledTimeStamp } : current));
			} catch {
				// Keep the loaded rows and retry on the next successful first-page refresh.
			}
		}

		refreshOlderPages();

		return () => {
			isActive = false;
		};
	}, [firstPage, fulfilledTimeStamp, isLoadingMore, isOpen, olderPage, refreshPage, tenant]);

	async function loadMore() {
		if (!isOpen || !next || pageRequest.current || isReadAllPending.current) return;

		setHasPageError(false);
		setIsLoadingMore(true);
		const firstRows = firstPage?.data ?? [];
		const request = fetchPage({ tenant, beforeId: next });
		pageRequest.current = request;

		try {
			const page = await request.unwrap();
			if (pageRequest.current !== request) return;
			setOlderPage((previous) => ({
				rows: mergeRows(previous?.rows ?? firstRows, page.data),
				next: page.next_before_id,
				refreshedAt: previous ? previous.refreshedAt : fulfilledTimeStamp,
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
		if (pendingReadIds.current.has(id) || isReadAllPending.current) return;

		pendingReadIds.current.add(id);
		setPendingReads([...pendingReadIds.current]);
		setHasReadError(false);
		setHasReadAllError(false);

		try {
			await markRead({ tenant, id }).unwrap();
			const pendingPage = pageRequest.current;
			pageRequest.current = null;
			pendingPage?.abort();
			setIsLoadingMore(false);
			setOlderPage((page) => page && { ...page, rows: page.rows.filter((row) => row.id !== id) });
		} catch {
			setHasReadError(true);
		} finally {
			pendingReadIds.current.delete(id);
			setPendingReads([...pendingReadIds.current]);
		}
	}

	async function markAllAsRead() {
		if (isReadAllPending.current || pendingReadIds.current.size > 0) return;

		isReadAllPending.current = true;
		setHasReadError(false);
		setHasReadAllError(false);

		try {
			await markAllRead({ tenant }).unwrap();
			const pendingPage = pageRequest.current;
			pageRequest.current = null;
			pendingPage?.abort();
			setIsLoadingMore(false);
			setOlderPage(undefined);
			setHasPageError(false);
		} catch {
			setHasReadAllError(true);
		} finally {
			isReadAllPending.current = false;
		}
	}

	return {
		rows,
		unreadCount: firstPage?.unread_count ?? 0,
		isLoading: isFetching && !firstPage,
		hasFeedError: isError && !firstPage,
		hasPageError,
		hasReadError,
		hasReadAllError,
		isMarkingAllRead,
		isLoadingMore,
		hasMore: Boolean(next),
		pendingReads,
		loadMore,
		markAsRead,
		markAllAsRead,
		refetch,
	};
}
