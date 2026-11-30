import { subscribeToCable } from "@/shared/api/action-cable";

export function subscribeToNotifications(tenant: string, onChange: VoidFunction): VoidFunction {
	const channel = { channel: "SystemNotificationsChannel", tenant };

	return subscribeToCable(channel, { connected: onChange, received: onChange });
}
