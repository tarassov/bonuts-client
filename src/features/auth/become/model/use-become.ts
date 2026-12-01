import { persistAuthSession, SESSION_LOGIN_HEADERS, useAuthTenant } from "@/shared/model/auth";
import { useNotification } from "@/shared/ui/notification";

import { useGetProfileQuery, usePostBecomeMutation } from "@/services/api/bonuts-api";
import { useAppDispatch, useAppSelector } from "@/services/redux/store/store";

export function useBecome(userId?: number) {
	const dispatch = useAppDispatch();
	const legacyBearer = useAppSelector((state) => state.auth.legacyBearer);
	const tenant = useAuthTenant();
	const { data } = useGetProfileQuery({ tenant: tenant || undefined }, { skip: !tenant });
	const [postBecome, { isLoading }] = usePostBecomeMutation();
	const { showResponseError } = useNotification();
	const canBecome = Boolean(legacyBearer) && data?.data?.attributes?.system_admin === true && !!userId && userId !== data?.data?.attributes?.user_id;

	const become = async () => {
		if (!canBecome || !userId || isLoading) return;

		try {
			const payload = await postBecome({ ...SESSION_LOGIN_HEADERS, body: { user_id: userId } }).unwrap();
			if (!("data" in payload)) return;
			dispatch(persistAuthSession(payload));
			// Reload clears all in-memory data and permissions from the administrator session.
			window.location.assign("/");
		} catch (error) {
			showResponseError(error);
		}
	};

	return { canBecome, isLoading, become };
}
