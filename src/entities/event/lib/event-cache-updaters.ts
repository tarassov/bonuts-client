import type { PostEventsByIdLikeApiResponse } from "services/api/bonuts-api";
import type { RootState } from "services/redux/store/store";

import type { eventsApi } from "../api/events-api";

type TEventCacheApi = { util: Pick<typeof eventsApi.util, "selectInvalidatedBy" | "updateQueryData"> };

type TEventEntity = {
	id?: string | number;
	attributes?: {
		content?: string;
		liked?: boolean;
		likes?: Array<unknown>;
	};
};

type TEventCacheName = "getEvents" | "getEventsFeed" | "getEventsById" | "getEventsPinned";

const EVENT_CACHE_NAMES: ReadonlyArray<TEventCacheName> = ["getEvents", "getEventsFeed", "getEventsById", "getEventsPinned"];

type TEventCacheRef = {
	endpointName: TEventCacheName;
	originalArgs: unknown;
};

type TPatchCollection = { undo: () => void };
export type TDispatchWithPatches = (action: unknown) => TPatchCollection;

const getEventCacheRefs = (eventsApi: TEventCacheApi, state: RootState): Array<TEventCacheRef> => {
	const invalidated = eventsApi.util.selectInvalidatedBy(state, ["Event"]);

	return invalidated
		.filter((cache): cache is typeof cache & TEventCacheRef => {
			return EVENT_CACHE_NAMES.some((endpointName) => endpointName === cache.endpointName);
		})
		.map(({ endpointName, originalArgs }) => ({ endpointName, originalArgs }));
};

const forEachEventInDraft = (draft: unknown, eventId: string, callback: (event: TEventEntity) => void) => {
	const mutableDraft = draft as {
		data?: TEventEntity | Array<TEventEntity>;
		pages?: Array<{ data?: Array<TEventEntity> }>;
	};

	if (Array.isArray(mutableDraft.data)) {
		mutableDraft.data.forEach((event) => {
			if (String(event.id) === eventId) callback(event);
		});
	}

	if (mutableDraft.data && !Array.isArray(mutableDraft.data) && String(mutableDraft.data.id) === eventId) {
		callback(mutableDraft.data);
	}

	if (Array.isArray(mutableDraft.pages)) {
		mutableDraft.pages.forEach((page) => {
			if (!Array.isArray(page.data)) return;
			page.data.forEach((event) => {
				if (String(event.id) === eventId) callback(event);
			});
		});
	}
};

export const patchEventCaches = (eventsApi: TEventCacheApi, dispatch: TDispatchWithPatches, state: RootState, eventId: string, callback: (event: TEventEntity) => void): TPatchCollection[] => {
	return getEventCacheRefs(eventsApi, state).map((cacheRef) => {
		return dispatch(
			eventsApi.util.updateQueryData(cacheRef.endpointName, cacheRef.originalArgs as never, (draft: unknown) => {
				forEachEventInDraft(draft, eventId, callback);
			})
		);
	});
};

export const mergeServerLikeResponse = (eventsApi: TEventCacheApi, dispatch: TDispatchWithPatches, state: RootState, eventId: string, response: PostEventsByIdLikeApiResponse): void => {
	const serverEvent = response?.data;
	if (!serverEvent) return;

	patchEventCaches(eventsApi, dispatch, state, eventId, (event) => {
		Object.assign(event, serverEvent);
	});
};
