import { useCallback, useEffect, useId } from "react";
import { useStore } from "react-redux";
import { generatePath } from "react-router-dom";

import { BntRoutes } from "@/shared/config/routes";
import { useModal } from "@/shared/lib/modal";
import { useAppNavigate } from "@/shared/lib/navigation";
import { authTenantSelector } from "@/shared/model/auth";
import { useLoader } from "@/shared/ui/loader";
import { ESeverity, useNotification } from "@/shared/ui/notification";

import type { AccountType } from "@/entities/account";

import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { routesPath } from "@/routes/config/routes-path";
import { apiProfileAdaptor } from "@/services/adaptor/api-profile-adaptor";
import { bonutsApi } from "@/services/api/bonuts-api";
import { texts_p } from "@/services/localization/texts";
import { type RootState, useAppDispatch } from "@/services/redux/store/store";
import type { TProfile } from "@/types/model";

type TProfilePreviewRequest = { ownerId: string; closeLoader: VoidFunction };

// All profile buttons in the same store compete for a single preview.
const pendingPreviews = new WeakMap<object, TProfilePreviewRequest>();

export const useEmployeeUi = (employee?: TProfile) => {
	const { ViewEmployee } = useModal();
	const { navigate, navigateWithSearchParams } = useAppNavigate();
	const { t } = useBntTranslate();
	const { showGeneralError, showNotification } = useNotification();
	const dispatch = useAppDispatch();
	const store = useStore<RootState>();
	const ownerId = useId();
	const { openLoader, closeLoader } = useLoader(`employee-preview-${ownerId}`);

	useEffect(
		() => () => {
			if (pendingPreviews.get(store)?.ownerId === ownerId) pendingPreviews.delete(store);
		},
		[ownerId, store]
	);

	const showEmployee = (id?: number) => {
		const profileId = id || employee?.id;

		if (profileId && !employee?.bot) navigate(generatePath(routesPath[BntRoutes.EmployeePreview], { id: profileId.toString() }));
	};
	const showEmployeeModal = async (id?: number, title?: string) => {
		if (!id) return;

		const tenant = authTenantSelector(store.getState());
		const request = { ownerId, closeLoader };

		pendingPreviews.get(store)?.closeLoader();
		pendingPreviews.set(store, request);
		openLoader();

		try {
			const { data, error } = await dispatch(bonutsApi.endpoints.getProfilesById.initiate({ id: id.toString(), tenant: tenant || undefined }, { subscribe: false }));
			if (pendingPreviews.get(store) !== request || authTenantSelector(store.getState()) !== tenant) return;
			// The RTK error middleware reports rejected requests.
			if (error) return;

			const target = apiProfileAdaptor(data);
			if (!target) {
				showGeneralError();
				return;
			}
			if (!target.bot) ViewEmployee.show({ id, title: title || t(texts_p.profile, { capitalize: true }) || "" });
		} finally {
			if (pendingPreviews.get(store) === request) {
				pendingPreviews.delete(store);
				closeLoader();
			}
		}
	};

	const toEmployeeList = () => {
		navigate(routesPath[BntRoutes.Employees]);
	};

	const toAccountOperations = useCallback(
		(accountType?: AccountType) => {
			if (employee?.id) {
				const path = routesPath[BntRoutes.AccountOperations].replace(":id", employee.id.toString());
				navigateWithSearchParams(path, { accountType });
			} else {
				showNotification(texts_p.profile_not_found, ESeverity.Warning);
			}
		},
		[employee?.id, navigateWithSearchParams, showNotification]
	);

	return {
		showEmployee,
		showEmployeeModal,
		toEmployeeList,
		toAccountOperations,
	};
};
