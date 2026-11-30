import { useBntTranslate } from "hooks/use-bnt-translate";
import { useProjectNavigate } from "hooks/use-project-navigate";
import { useGetUsersRecoverQuery, usePostUsersPasswordMutation, usePutUsersPasswordMutation } from "services/api/bonuts-api";
import { texts_c, texts_r } from "services/localization/texts";

import { isBlank } from "@/shared/lib/type-guards";
import { persistAuthSession, SESSION_LOGIN_HEADERS } from "@/shared/model/auth";
import { useNotification } from "@/shared/ui/notification";

import { useAppDispatch } from "@/services/redux/store/store";

export const usePasswordRecover = (token?: string) => {
	const [putPasswordRecover] = usePutUsersPasswordMutation();
	const [postPassword] = usePostUsersPasswordMutation();
	const { showResponseError } = useNotification();
	const dispatch = useAppDispatch();

	const { data: user, isLoading, isError, isSuccess } = useGetUsersRecoverQuery({ recoverToken: token }, { skip: !token });

	const { showNotification } = useNotification();
	const { navigateToRoot } = useProjectNavigate();
	const { translate } = useBntTranslate();
	const sendRecoverEmail = async (email: string) => {
		try {
			await putPasswordRecover({ body: { email } }).unwrap();
			showNotification(translate(texts_r.recover_email_has_been_sent, { capitalize: true }));
		} catch (e) {
			showResponseError(e);
		}
	};

	const changePassword = async (password: string) => {
		if (isBlank(token)) return;

		try {
			const response = await postPassword({ ...SESSION_LOGIN_HEADERS, body: { password, recover_token: token } }).unwrap();
			if ("data" in response) {
				dispatch(persistAuthSession(response));
				showNotification(translate(texts_c.confirmed, { capitalize: true }));
				navigateToRoot();
			}
		} catch (e) {
			showResponseError(e);
		}
	};

	return { sendRecoverEmail, changePassword, isError, isLoading, user, isSuccess };
};
