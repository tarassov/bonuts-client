import { useCallback, useState } from "react";
import { push } from "redux-first-history";

import { storage } from "@/shared/lib/localStorage";

import { clearAuthSession, persistAuthSession, restoreAuthSession, SESSION_LOGIN_HEADERS } from "./persist-auth-session";
import { type PostAuthenticateApiArg, useDeleteSessionMutation, usePostAuthenticateMutation, usePostDemoAuthenticateMutation } from "@/services/api/bonuts-api";
import { authActions } from "@/services/redux/slice/auth-slice";
import { useAppDispatch, useAppSelector } from "@/services/redux/store/store";

export function useAuth() {
	const dispatch = useAppDispatch();
	const auth = useAppSelector((store) => store.auth);
	const [isAuthLoading, setIsAuthLoading] = useState(true);
	const [postAuthenticate, { isLoading: isLogging, error: authError }] = usePostAuthenticateMutation();
	const [postDemoAuthenticate, { isLoading: isDemoLogging, error: authDemoError }] = usePostDemoAuthenticateMutation();
	const [deleteSession, { isLoading: isSigningOut }] = useDeleteSessionMutation();

	const signIn = async ({ body }: PostAuthenticateApiArg): Promise<void> => {
		const result = await postAuthenticate({
			...SESSION_LOGIN_HEADERS,
			body: { email: body.email.trim(), password: body.password },
		});
		if (result.data && "data" in result.data) {
			dispatch(persistAuthSession(result.data));
		}
	};

	const demoSignIn = async (): Promise<void> => {
		const result = await postDemoAuthenticate(SESSION_LOGIN_HEADERS);
		if (result.data && "data" in result.data) {
			dispatch(persistAuthSession(result.data));
		}
	};

	const signOut = async ({ stayOnPage = false } = {}): Promise<void> => {
		const result = await deleteSession({});
		if ("data" in result) {
			dispatch(clearAuthSession());
			if (!stayOnPage) dispatch(push("/login"));
		}
	};

	const checkAuth = useCallback(async () => {
		setIsAuthLoading(true);
		try {
			return await dispatch(restoreAuthSession());
		} finally {
			setIsAuthLoading(false);
		}
	}, [dispatch]);

	const setTenant = useCallback(
		async (name: string) => {
			storage.setValue("tenant", name);
			dispatch(authActions.selectTenant(name));
		},
		[dispatch]
	);

	return {
		isLogging: isLogging || isDemoLogging,
		isAuthLoading,
		authError: authError || authDemoError,
		signIn,
		demoSignIn,
		signOut,
		isSigningOut,
		checkAuth,
		auth,
		setTenant,
	};
}
