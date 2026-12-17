import { isAdmin } from "@/shared/lib/user";
import { useCurrentProfile } from "@/shared/model/auth";

import { TenantFeatureFlag, useTenantFeatureFlags } from "@/entities/tenant";

/** The chat entry points are shown only to admins of a tenant where the flag is on; the API enforces the same rule. */
export const useHrChatAccess = () => {
	const { profile } = useCurrentProfile();
	const { hasFeatureFlag } = useTenantFeatureFlags(TenantFeatureFlag.HrSummaryAi);

	return { isAvailable: isAdmin(profile) && hasFeatureFlag };
};
