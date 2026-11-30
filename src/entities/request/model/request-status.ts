import { texts_r } from "@/services/localization/texts";

export enum PurchaseRequestStatus {
	new = 0,
	processing = 1,
	received = 2,
}

export const requestStatusLabels = {
	[PurchaseRequestStatus.new]: texts_r.request_new,
	[PurchaseRequestStatus.processing]: texts_r.request_processing,
	[PurchaseRequestStatus.received]: texts_r.request_received,
} satisfies Record<PurchaseRequestStatus, texts_r>;

export function isPurchaseRequestStatus(status: number | undefined): status is PurchaseRequestStatus {
	return status !== undefined && Object.hasOwn(requestStatusLabels, status);
}
