import { Link } from "react-router-dom";
import { ChatBubbleOutlineRounded, CheckRounded, ChevronRightRounded, DonutLargeRounded, FavoriteBorderRounded, PaidOutlined, TaskAltRounded, WorkspacePremiumOutlined } from "@mui/icons-material";
import { Box, ButtonBase, IconButton, Typography } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";

import { useRelativeDateLabel } from "@/shared/lib/date";

import { getNotificationDestination, type TNotificationDestination } from "../model/notification-destination";

import styles from "./system-notification-row.module.scss";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import type { SystemNotification } from "@/services/api/bonuts-api";
import { texts_m, texts_u } from "@/services/localization/texts";

const appearances = {
	donuts_received: { Icon: DonutLargeRounded, tone: "primary" },
	coins_received: { Icon: PaidOutlined, tone: "secondary" },
	post_like: { Icon: FavoriteBorderRounded, tone: "error" },
	comment_reply: { Icon: ChatBubbleOutlineRounded, tone: "accent" },
	new_comment: { Icon: ChatBubbleOutlineRounded, tone: "accent" },
	request_status_changed: { Icon: TaskAltRounded, tone: "info" },
	weekly_reward: { Icon: WorkspacePremiumOutlined, tone: "secondary" },
} as const satisfies Record<SystemNotification["kind"], { Icon: typeof DonutLargeRounded; tone: string }>;

const NotificationIcon = styled("span", { shouldForwardProp: (prop) => prop !== "tone" })<{ tone: (typeof appearances)[SystemNotification["kind"]]["tone"] }>(({ theme, tone }) => ({
	color: theme.palette[tone].dark,
	backgroundColor: alpha(theme.palette[tone].main, 0.16),
}));

const NotificationItem = styled("li", { shouldForwardProp: (prop) => prop !== "isUnread" })<{ isUnread: boolean }>(({ theme, isUnread }) => ({
	backgroundColor: isUnread ? alpha(theme.palette.primary.main, 0.08) : undefined,
	borderBottom: `1px solid ${theme.palette.divider}`,
}));

type TSystemNotificationRowProps = {
	notification: SystemNotification;
	isMarkingRead: boolean;
	onMarkRead: (id: number) => void;
	onOpen: (destination: TNotificationDestination, unreadNotificationId?: number) => void;
};

export function SystemNotificationRow({ notification, isMarkingRead, onMarkRead, onOpen }: TSystemNotificationRowProps) {
	const { t } = useBntTranslate();
	const { id, kind, message, created_at, read_at, path } = notification;
	const { Icon, tone } = appearances[kind] ?? appearances.request_status_changed;
	const isUnread = !read_at;
	const destination = getNotificationDestination(path);
	const date = new Date(created_at);
	const dateLabel = useRelativeDateLabel(date);
	const label = isUnread ? t(texts_u.unread_notification) : undefined;

	function openNotification() {
		if (destination) onOpen(destination, isUnread ? id : undefined);
	}

	const content = (
		<>
			<NotificationIcon className={styles.icon} tone={tone} aria-hidden="true">
				<Icon fontSize="small" />
			</NotificationIcon>
			<Box className={styles.message}>
				<Typography component="span" variant="body2" fontWeight={isUnread ? 700 : 400}>
					{message}
				</Typography>
				<Typography component="time" dateTime={created_at} title={date.toLocaleString()} color="text.secondary" variant="caption">
					{dateLabel}
				</Typography>
			</Box>
			{destination && <ChevronRightRounded color="action" fontSize="small" />}
		</>
	);

	return (
		<NotificationItem className={styles.row} isUnread={isUnread}>
			{destination?.kind === "event" ? (
				<ButtonBase component={Link} to={destination.href} className={styles.content} onClick={openNotification}>
					{content}
				</ButtonBase>
			) : destination ? (
				<ButtonBase className={styles.content} onClick={openNotification}>
					{content}
				</ButtonBase>
			) : (
				<div className={styles.content}>{content}</div>
			)}
			{isUnread && (
				<Box className={styles.actions}>
					<Box className={styles.dot} component="span" role="img" aria-label={label} bgcolor="primary.main" />
					<IconButton color="primary" aria-label={t(texts_m.mark_notification_as_read)} title={t(texts_m.mark_notification_as_read)} disabled={isMarkingRead} onClick={() => onMarkRead(id)}>
						<CheckRounded fontSize="small" />
					</IconButton>
				</Box>
			)}
		</NotificationItem>
	);
}
