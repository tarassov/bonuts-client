import { API_URL, API_URL_LOCAL, USE_LOCAL_API } from "@/shared/config/api";

import { createConsumer } from "@rails/actioncable";

type TChannelParams = { channel: string } & Record<string, string>;
type TChannelCallbacks = {
	connected?: () => void;
	disconnected?: () => void;
	rejected?: () => void;
	received: (message: unknown) => void;
};

export function subscribeToCable(params: TChannelParams, callbacks: TChannelCallbacks): VoidFunction {
	const apiUrl = USE_LOCAL_API ? API_URL_LOCAL : API_URL;
	const url = new URL("/cable", new URL(apiUrl || "/", window.location.origin));
	const consumer = createConsumer(url.href);
	const subscription = consumer.subscriptions.create(params, callbacks);

	return () => {
		subscription.unsubscribe();
		consumer.disconnect();
	};
}
