import { Alert, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography } from "@mui/material";

import type { TNotificationDestination } from "@/entities/system-notification";

import { useGetNotificationRequestQuery } from "../api/notification-target-api";

import { skipToken } from "@reduxjs/toolkit/query";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { useGetProfilePicturesByIdQuery } from "@/services/api/bonuts-api";
import { texts_c, texts_n, texts_p, texts_r } from "@/services/localization/texts";

const requestStatusLabels: Partial<Record<number, texts_r>> = {
	0: texts_r.request_new,
	1: texts_r.request_processing,
	2: texts_r.request_received,
};

type TNotificationTargetDialogProps = {
	tenant: string;
	target: Exclude<TNotificationDestination, { kind: "event" }>;
	onClose: VoidFunction;
};

export function NotificationTargetDialog({ tenant, target, onClose }: TNotificationTargetDialogProps) {
	const { t } = useBntTranslate();
	const isPhoto = target.kind === "photo";
	const args = { id: target.id, tenant };
	const photo = useGetProfilePicturesByIdQuery(isPhoto ? args : skipToken);
	const request = useGetNotificationRequestQuery(isPhoto ? skipToken : args);
	const photoData = photo.currentData?.data;
	const requestData = request.currentData?.data?.attributes;
	const image = photoData?.image.url || photoData?.image.preview.url || photoData?.image.thumb.url;
	const requestStatus = requestData?.status === undefined ? undefined : requestStatusLabels[requestData.status];
	const isLoading = photo.isFetching || request.isFetching;
	const hasTarget = isPhoto ? Boolean(image) : Boolean(requestData);
	const title = isPhoto ? t(texts_p.photos) : (requestData?.donut_name ?? t(texts_r.requests));

	return (
		<Dialog open onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="notification-target-title">
			<DialogTitle id="notification-target-title">{title}</DialogTitle>
			<DialogContent dividers>
				{isLoading && !hasTarget ? <CircularProgress size={24} /> : !hasTarget ? <Alert severity="warning">{t(texts_n.notification_target_unavailable)}</Alert> : null}
				{image && <Box component="img" src={image} alt={photoData?.caption ?? title} sx={{ width: "100%", objectFit: "contain" }} />}
				{photoData?.comments.length ? (
					<Stack component="ul" gap={1} sx={{ pl: 2 }}>
						{photoData.comments.map((comment) => (
							<li key={comment.id}>
								<Typography variant="subtitle2">{comment.user_name}</Typography>
								<Typography variant="body2">{comment.content}</Typography>
							</li>
						))}
					</Stack>
				) : null}
				{requestData && (
					<Stack gap={1}>
						<Typography variant="body2">{requestData.name}</Typography>
						{requestStatus && <Typography variant="body2">{t(requestStatus)}</Typography>}
						<Typography color="text.secondary" variant="body2">
							{new Date(requestData.created_at).toLocaleDateString()}
						</Typography>
					</Stack>
				)}
			</DialogContent>
			<DialogActions>
				<Button onClick={onClose}>{t(texts_c.close, { capitalize: true })}</Button>
			</DialogActions>
		</Dialog>
	);
}
