import { type MouseEvent, useRef, useState } from "react";
import { InView } from "react-intersection-observer";
import { useLocation } from "react-router-dom";
import { CloseRounded, NotificationsNoneRounded, NotificationsOffOutlined } from "@mui/icons-material";
import { Alert, Badge, Box, Button, CircularProgress, IconButton, Popover, Stack, Tooltip, Typography } from "@mui/material";

import { isBlank } from "@/shared/lib/type-guards";

import { SystemNotificationRow, type TNotificationDestination } from "@/entities/system-notification";

import { useSystemNotifications } from "../model/use-system-notifications";

import { NotificationTargetDialog } from "./notification-target-dialog";
import styles from "./system-notifications.module.scss";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_c, texts_m, texts_n, texts_r } from "@/services/localization/texts";

export function SystemNotifications({ tenant }: { tenant: string }) {
	const { t } = useBntTranslate();
	const location = useLocation();
	const closeButton = useRef<HTMLButtonElement>(null);
	const [anchor, setAnchor] = useState<{ button: HTMLElement; locationKey: string } | null>(null);
	const [target, setTarget] = useState<Exclude<TNotificationDestination, { kind: "event" }> | null>(null);
	const anchorEl = anchor?.locationKey === location.key ? anchor.button : null;
	const label = t(texts_n.notifications, { capitalize: true });
	const isOpen = Boolean(anchorEl);
	const feed = useSystemNotifications(tenant, isOpen);
	const accessibleLabel = feed.unreadCount ? `${label} (${feed.unreadCount})` : label;

	function toggle(event: MouseEvent<HTMLElement>) {
		setAnchor(isOpen ? null : { button: event.currentTarget, locationKey: location.key });
	}

	function close() {
		setAnchor(null);
	}

	function openTarget(destination: TNotificationDestination, unreadNotificationId?: number) {
		if (!isBlank(unreadNotificationId)) feed.markAsRead(unreadNotificationId);
		close();
		if (destination.kind !== "event") setTarget(destination);
	}

	function markAsRead(id: number) {
		// The action disappears when the row is read. Keep keyboard focus within the panel.
		closeButton.current?.focus();
		feed.markAsRead(id);
	}

	function markAllAsRead() {
		closeButton.current?.focus();
		feed.markAllAsRead();
	}

	function loadMore(inView: boolean) {
		if (inView && !feed.hasPageError) feed.loadMore();
	}

	return (
		<>
			<Tooltip title={label}>
				<IconButton color="inherit" aria-label={accessibleLabel} aria-haspopup="dialog" aria-expanded={isOpen} aria-controls={isOpen ? "system-notifications" : undefined} onClick={toggle}>
					<Badge badgeContent={feed.unreadCount} color="primary">
						<NotificationsNoneRounded />
					</Badge>
				</IconButton>
			</Tooltip>
			<Popover
				open={isOpen}
				anchorEl={anchorEl}
				onClose={close}
				anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
				transformOrigin={{ vertical: "top", horizontal: "right" }}
				slotProps={{ paper: { className: styles.panel, role: "dialog", "aria-labelledby": "system-notifications-title", id: "system-notifications" } }}
			>
				<Stack component="header" direction="row" alignItems="center" justifyContent="space-between" className={styles.header}>
					<Typography id="system-notifications-title" component="h2" variant="h6">
						{label}
					</Typography>
					<IconButton aria-label={t(texts_c.close, { capitalize: true })} ref={closeButton} onClick={close} autoFocus>
						<CloseRounded />
					</IconButton>
				</Stack>
				{feed.unreadCount > 0 && (
					<Box className={styles.actions}>
						<Button size="small" disabled={feed.isMarkingAllRead || feed.pendingReads.length > 0} onClick={markAllAsRead}>
							{t(texts_m.mark_all_notifications_as_read)}
						</Button>
					</Box>
				)}
				<Box className={styles.scroll} aria-busy={feed.isLoading || feed.isLoadingMore || feed.isMarkingAllRead}>
					{feed.hasFeedError && (
						<Alert severity="error" action={<Button onClick={feed.refetch}>{t(texts_r.retry_notifications)}</Button>}>
							{t(texts_n.notifications_loading_error)}
						</Alert>
					)}
					{feed.hasReadError && <Alert severity="error">{t(texts_m.mark_notification_read_error)}</Alert>}
					{feed.hasReadAllError && <Alert severity="error">{t(texts_m.mark_all_notifications_read_error)}</Alert>}
					{feed.isLoading && (
						<Box className={styles.status}>
							<CircularProgress size={24} />
						</Box>
					)}
					{!feed.isLoading && !feed.hasFeedError && feed.rows.length === 0 && (
						<Stack className={styles.empty} alignItems="center" gap={1.5} color="text.secondary">
							<NotificationsOffOutlined fontSize="large" aria-hidden />
							<Typography variant="body2">{t(texts_n.no_notifications)}</Typography>
						</Stack>
					)}
					<ul className={styles.list}>
						{feed.rows.map((row) => (
							<SystemNotificationRow key={row.id} notification={row} isMarkingRead={feed.isMarkingAllRead || feed.pendingReads.includes(row.id)} onMarkRead={markAsRead} onOpen={openTarget} />
						))}
					</ul>
					{feed.hasPageError && (
						<Alert severity="error" action={<Button onClick={feed.loadMore}>{t(texts_r.retry_notifications)}</Button>}>
							{t(texts_n.notifications_loading_error)}
						</Alert>
					)}
					{feed.isLoadingMore ? (
						<Box className={styles.status}>
							<CircularProgress size={20} />
						</Box>
					) : (
						feed.hasMore && !feed.isMarkingAllRead && <InView key={feed.rows.at(-1)?.id} as="div" onChange={loadMore} />
					)}
				</Box>
			</Popover>
			{target && <NotificationTargetDialog tenant={tenant} target={target} onClose={() => setTarget(null)} />}
		</>
	);
}
