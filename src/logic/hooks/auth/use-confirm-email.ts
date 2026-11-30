import { useBntTranslate } from "hooks/use-bnt-translate";
import { useProjectNavigate } from "hooks/use-project-navigate";
import { useGetConfirmEmailQuery, usePostConfirmEmailMutation } from "services/api/bonuts-api";
import { texts_c } from "services/localization/texts";

import { persistAuthSession, SESSION_LOGIN_HEADERS } from "@/shared/model/auth";
import { useNotification } from "@/shared/ui/notification";

import { useAppDispatch } from "@/services/redux/store/store";

export const useConfirmEmail = (token?: string) => {
	const { data, isLoading } = useGetConfirmEmailQuery({ token }, { skip: !token });
	const [postConfirm] = usePostConfirmEmailMutation();
	const dispatch = useAppDispatch();
	const { showNotification } = useNotification();
	const { translate } = useBntTranslate();
	const { navigateToRoot } = useProjectNavigate();

	const confirm = async (): Promise<void> => {
		if (!token) return;

		const result = await postConfirm({ ...SESSION_LOGIN_HEADERS, body: { token } });
		if (result.data && "data" in result.data) {
			dispatch(persistAuthSession(result.data));
			showNotification(translate(texts_c.confirmed, { capitalize: true }));
			navigateToRoot();
		}
	};

	return { confirm, user: data?.data, isLoading };
};
