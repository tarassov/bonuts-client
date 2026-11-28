export function getNotificationDestination(path: string | null) {
	const match = /^\/?(event|profile_pictures|requests)\/([1-9]\d*)$/.exec(path ?? "");
	if (!match) return null;

	const id = Number(match[2]);
	if (!Number.isSafeInteger(id)) return null;

	switch (match[1]) {
		case "event":
			return { kind: "event", href: `/event/${id}` } as const;
		case "profile_pictures":
			return { kind: "photo", id } as const;
		case "requests":
			return { kind: "request", id } as const;
		default:
			return null;
	}
}

export type TNotificationDestination = NonNullable<ReturnType<typeof getNotificationDestination>>;
