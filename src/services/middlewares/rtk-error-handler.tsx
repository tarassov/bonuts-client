import i18next from "i18next";

import { getResponseErrorMessage } from "@/shared/lib/notification";
import { clearAuthSession } from "@/shared/model/auth";
import { showError } from "@/shared/ui/notification";

import { isRejectedWithValue, type Middleware } from "@reduxjs/toolkit";
import { Errors } from "@/constants/dictionary";
import { bonutsApi } from "@/services/api/bonuts-api";
import { texts_s } from "@/services/localization/texts";
import type { AppDispatch, RootState } from "@/services/redux/store/store";

const SILENT_ERROR_ENDPOINTS: ReadonlySet<string> = new Set(["getWeeklyRecognitionBadgesLatest"]);

const getEndpointName = (action: unknown) => {
	const meta = (action as { meta?: { arg?: { endpointName?: unknown } } })?.meta;

	return typeof meta?.arg?.endpointName === "string" ? meta.arg.endpointName : null;
};

export const rtkErrorHandler: Middleware = (api) => (next) => (action) => {
	if (!isRejectedWithValue(action) || !action.payload || typeof action.payload !== "object") {
		return next(action);
	}

	const endpoint = getEndpointName(action);
	const status = "status" in action.payload ? action.payload.status : undefined;
	if (endpoint === "getInvitationsResolve" && status === 404) return next(action);
	if (endpoint === "postSessionMigrate" && status === 409) {
		showError(i18next.t(texts_s.switch_account_after_session_conflict));
		return next(action);
	}
	if ((endpoint && SILENT_ERROR_ENDPOINTS.has(endpoint)) || (endpoint === "getSession" && status === 401) || (endpoint === "postSessionMigrate" && (status === 401 || status === 410))) {
		return next(action);
	}

	if (endpoint !== "getConfirmEmail" && endpoint !== "postConfirmEmail") {
		const errorMessage = getResponseErrorMessage(action.payload);
		showError(errorMessage ? i18next.t(errorMessage) : Errors.DATA_FETCHING_ERROR);
	}

	const auth = (api.getState() as RootState).auth;
	if (status === 401 && endpoint !== "postBecome" && auth.isAuthenticated) {
		const dispatch = api.dispatch as AppDispatch;
		dispatch(bonutsApi.endpoints.getSession.initiate({}, { forceRefetch: true, subscribe: false })).then(({ error }) => {
			if (error && "status" in error && error.status === 401 && (api.getState() as RootState).auth.csrfToken === auth.csrfToken) {
				dispatch(clearAuthSession());
			}
		});
	}

	return next(action);
};
