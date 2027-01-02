import { useBntTranslate } from "hooks/use-bnt-translate";
import { useProjectNavigate } from "hooks/use-project-navigate";
import { useGetConfirmEmailQuery, usePostConfirmEmailMutation } from "services/api/bonuts-api";
import { texts_c } from "services/localization/texts";

import { useResponseErrorMessage } from "@/shared/lib/notification";
import { persistAuthSession, SESSION_LOGIN_HEADERS } from "@/shared/model/auth";
import { useNotification } from "@/shared/ui/notification";

import { useAppDispatch } from "@/services/redux/store/store";

export const useConfirmEmail = (token?: string) => {
	const { currentData, error, isFetching, refetch } = useGetConfirmEmailQuery({ token }, { skip: !token });
	const [postConfirm, { isLoading: isConfirming, error: submissionError }] = usePostConfirmEmailMutation();
	const dispatch = useAppDispatch();
	const { showNotification } = useNotification();
	const { translate } = useBntTranslate();
	const { getLocalizedResponseErrorMessage } = useResponseErrorMessage();
	const { navigateToRoot } = useProjectNavigate();

	const confirm = async (): Promise<void> => {
		if (!token || isConfirming) return;

		const result = await postConfirm({ ...SESSION_LOGIN_HEADERS, body: { token } });
		if (result.data && "data" in result.data) {
			dispatch(persistAuthSession(result.data));
			showNotification(translate(texts_c.confirmed, { capitalize: true }));
			navigateToRoot();
		}
	};

	const isMissing = error && "status" in error && error.status === 404;

	return {
		confirm,
		email: currentData?.data?.attributes?.email,
		retryLookup: refetch,
		isLoading: isFetching && !currentData,
		isConfirming,
		isLookupFailed: Boolean(error && !isMissing),
		confirmationError: submissionError ? (getLocalizedResponseErrorMessage(submissionError) ?? translate(texts_c.could_not_confirm_email)) : null,
	};
};
