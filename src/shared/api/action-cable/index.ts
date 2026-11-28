import { createConsumer } from "@rails/actioncable";

type TChannelParams = { channel: string } & Record<string, string>;
type TChannelCallbacks = {
	connected?: () => void;
	disconnected?: () => void;
	rejected?: () => void;
	received: (message: unknown) => void;
};

export function subscribeToCable(url: string, params: TChannelParams, callbacks: TChannelCallbacks): VoidFunction {
	const consumer = createConsumer(url);
	const subscription = consumer.subscriptions.create(params, callbacks);

	return () => {
		subscription.unsubscribe();
		consumer.disconnect();
	};
}
