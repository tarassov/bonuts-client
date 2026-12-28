import { useAuth } from "@/shared/model/auth";

import { useGetProfileQuery, usePostSendConfirmEmailMutation } from "@/services/api/bonuts-api";

export const useVerifyEmail = () => {
	const { auth } = useAuth();
	const { currentData } = useGetProfileQuery({ tenant: auth.tenant }, { skip: !auth.tenant });
	const [send, { isLoading, isSuccess }] = usePostSendConfirmEmailMutation();
	const user = currentData?.included?.find((item) => item.attributes.id === auth.userId)?.attributes;
	const email = user?.email_confirmed === false ? user.email : undefined;
	const sendConfirmation = () => {
		if (email) send({ body: { email } });
	};

	return { email, sendConfirmation, isSending: isLoading, isSent: isSuccess };
};
