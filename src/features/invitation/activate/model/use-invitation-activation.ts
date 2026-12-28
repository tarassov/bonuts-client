import { useNavigate } from "react-router-dom";

import { BntRoutes } from "@/shared/config/routes";
import { persistAuthSession } from "@/shared/model/auth";

import { routesPath } from "@/routes/config/routes-path";
import { usePostInvitationsActivationMutation } from "@/services/api/bonuts-api";
import { useAppDispatch } from "@/services/redux/store/store";

export const useInvitationActivation = (token: string) => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const [activate, { isLoading, error }] = usePostInvitationsActivationMutation();
	const activatePassword = async (password: string) => {
		const result = await activate({ invitationActivationRequest: { token, password } });
		if (result.data) {
			navigate(routesPath[BntRoutes.Dashboard], { replace: true });
			dispatch(persistAuthSession(result.data));
		}
	};
	return { activatePassword, isLoading, isUnavailable: error && "status" in error && error.status === 404 };
};
