import { getFromLocalStorage } from "@/shared/lib/localStorage";
import { defaultTags } from "@/shared/lib/rtk";

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_URL, API_URL_LOCAL, USE_LOCAL_API } from "@/app/config";
import { AUTH_TOKEN } from "@/constants/auth-token";
import type { RootState } from "@/services/redux/store/store";

const baseQuery = fetchBaseQuery({
	baseUrl: USE_LOCAL_API ? API_URL_LOCAL : API_URL,
	prepareHeaders: (headers, { arg, endpoint, getState }) => {
		const { auth } = getState() as RootState;
		const method = typeof arg === "string" ? "GET" : (arg.method ?? "GET").toUpperCase();

		if (auth.csrfToken && method !== "GET" && method !== "HEAD") {
			headers.set("X-CSRF-Token", auth.csrfToken);
		}

		const bearer = endpoint === "postSessionMigrate" ? getFromLocalStorage<string>(AUTH_TOKEN) : endpoint === "postBecome" ? auth.legacyBearer : undefined;
		if (bearer) {
			headers.set("Authorization", `Bearer ${bearer}`);
		}

		return headers;
	},
	mode: "cors",
	credentials: "include",
});

export const emptySplitApi = createApi({
	baseQuery,
	tagTypes: defaultTags,
	endpoints: () => ({}),
});
