import type { FC } from "react";
import { Typography } from "@mui/material";

import { Messenger } from "@/features/3cx";

import styles from "./tenants-list-page.module.scss";
import { UserInvitationsList } from "@/components/invitation/user-invitations-list";
import { AccessibleTenantList } from "@/components/tenant/accessible-tenant-list/accessible-tenant-list";
import { UserTenantsList } from "@/components/tenant/user-tenant-list/user-tenants-list";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_c } from "@/services/localization/texts";

export const TenantsListPage: FC = () => {
	const { t } = useBntTranslate();

	return (
		<>
			<div className={styles.content}>
				<Typography component="h1" variant="h4">
					{t(texts_c.choose_a_team, { capitalize: true })}
				</Typography>
				<UserTenantsList />
				<UserInvitationsList />
				<AccessibleTenantList />
			</div>
			<Messenger />
		</>
	);
};
