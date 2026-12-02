import { afterEach, expect, it, vi } from "vitest";

import { eventsApi } from "./events-api";
import { configureStore } from "@reduxjs/toolkit";
import { waitFor } from "@testing-library/react";

vi.mock("@/app/config", () => ({ API_URL: "https://bonuts.test", USE_LOCAL_API: false }));

afterEach(() => vi.unstubAllGlobals());

it("refreshes the pinned comment count after a comment is submitted", async () => {
	const tenant = "test-team";
	const pinnedArgs = { tenant };
	const store = configureStore({
		reducer: { [eventsApi.reducerPath]: eventsApi.reducer, auth: () => ({}) },
		middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(eventsApi.middleware),
	});
	let commentCount = 0;
	vi.stubGlobal(
		"fetch",
		vi.fn(async (request: Request) => {
			const path = new URL(request.url).pathname;
			if (request.method === "GET" && path === "/events/pinned") {
				return Response.json({ data: [{ id: "17", type: "event", attributes: { comments_count: commentCount } }] });
			}
			if (request.method === "POST" && path === "/events/17/comments") {
				commentCount += 1;
				return Response.json({}, { status: 201 });
			}
			throw new Error(`Unexpected request: ${request.method} ${path}`);
		})
	);

	const pinned = store.dispatch(eventsApi.endpoints.getEventsPinned.initiate(pinnedArgs));
	try {
		const readPinnedCount = () => eventsApi.endpoints.getEventsPinned.select(pinnedArgs)(store.getState()).data?.data[0]?.attributes.comments_count;
		await pinned.unwrap();
		expect(readPinnedCount()).toBe(0);

		await store.dispatch(eventsApi.endpoints.postEventsByIdComments.initiate({ id: "17", body: { tenant, text: "Great work!" } })).unwrap();

		await waitFor(() => expect(readPinnedCount()).toBe(1));
	} finally {
		pinned.unsubscribe();
		store.dispatch(eventsApi.util.resetApiState());
	}
});
