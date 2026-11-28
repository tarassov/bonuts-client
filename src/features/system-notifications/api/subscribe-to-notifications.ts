import { subscribeToCable } from "@/shared/api/action-cable";
import { API_URL, API_URL_LOCAL, USE_LOCAL_API } from "@/shared/config/api";

export function subscribeToNotifications(tenant: string, onChange: VoidFunction): VoidFunction {
	const apiUrl = USE_LOCAL_API ? API_URL_LOCAL : API_URL;
	const url = new URL("/cable", new URL(apiUrl || "/", window.location.origin));
	const channel = { channel: "SystemNotificationsChannel", tenant };

	return subscribeToCable(url.href, channel, { connected: onChange, received: onChange });
}
