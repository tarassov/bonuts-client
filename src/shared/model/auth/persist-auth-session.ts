import { storage } from "@/shared/lib/localStorage";

import { resolveCurrentTenant } from "./resolve-current-tenant";
import { AUTH_TOKEN } from "@/constants/auth-token";
import { type BrowserSessionResponse, bonutsApi } from "@/services/api/bonuts-api";
import { authActions } from "@/services/redux/slice/auth-slice";
import type { AppDispatch, RootState } from "@/services/redux/store/store";

export const SESSION_LOGIN_HEADERS = { "X-Auth-Mode": "session" } as const;

function bearerMatchesSession(token: string, userId: number): boolean {
	const payload = token.split(".")[1];
	if (!payload) return false;

	try {
		// This only binds the legacy token to the browser's current user. The API validates it.
		const decoded: unknown = JSON.parse(atob(payload.replaceAll("-", "+").replaceAll("_", "/")));
		return !!decoded && typeof decoded === "object" && "user_id" in decoded && decoded.user_id === userId && "exp" in decoded && typeof decoded.exp === "number" && decoded.exp > Date.now() / 1000;
	} catch {
		return false;
	}
}

function clearLegacyBearer(): void {
	storage.setValue(AUTH_TOKEN, undefined);
}

export const persistAuthSession =
	({ data }: BrowserSessionResponse, { restore = false } = {}) =>
	(dispatch: AppDispatch, getState: () => RootState): void => {
		const { user_id: userId, tenants, csrf_token: csrfToken } = data;
		const legacyBearer = storage.getValue(AUTH_TOKEN);
		const canReuseBearer = restore && legacyBearer && bearerMatchesSession(legacyBearer, userId);

		if (legacyBearer && !canReuseBearer) {
			clearLegacyBearer();
		}

		const savedTenant = restore ? storage.getValue("tenant") : null;
		const currentTenant = tenants.find(({ name }) => name === savedTenant)?.name;
		const tenant = resolveCurrentTenant({ currentTenant, tenants });

		const previousUserId = getState().auth.userId;
		if (previousUserId && previousUserId !== userId) {
			dispatch(bonutsApi.util.resetApiState());
		}

		storage.setValue("tenant", tenant);
		dispatch(authActions.authenticate({ userId, email: data.email, csrfToken, tenant, legacyBearer: canReuseBearer ? legacyBearer : undefined }));
	};

export const clearAuthSession =
	() =>
	(dispatch: AppDispatch): void => {
		clearLegacyBearer();
		storage.setValue("tenant", undefined);
		dispatch(authActions.logout());
		dispatch(bonutsApi.util.resetApiState());
	};

export const restoreAuthSession =
	() =>
	async (dispatch: AppDispatch): Promise<boolean> => {
		const readSession = () => dispatch(bonutsApi.endpoints.getSession.initiate({}, { forceRefetch: true, subscribe: false }));
		const session = await readSession();

		if (session.isSuccess && session.data) {
			dispatch(persistAuthSession(session.data, { restore: true }));
			return true;
		}

		if (session.error && "status" in session.error && session.error.status === 401 && storage.getValue(AUTH_TOKEN)) {
			const migration = await dispatch(bonutsApi.endpoints.postSessionMigrate.initiate({}, { track: false }));
			const status = migration.error && "status" in migration.error ? migration.error.status : undefined;

			if ("data" in migration || status === 409) {
				const migratedSession = await readSession();
				if (migratedSession.isSuccess && migratedSession.data) {
					dispatch(persistAuthSession(migratedSession.data, { restore: true }));
					return true;
				}
			}

			if (status === 401 || status === 410) {
				clearLegacyBearer();
			}
		}

		return false;
	};
