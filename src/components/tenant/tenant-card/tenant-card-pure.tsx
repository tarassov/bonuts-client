import type { FC } from "react";
import { ChevronRightRounded } from "@mui/icons-material";

import { BntCancelButton, BntRegularSecondaryButton } from "@/shared/ui/buttons";
import { BntTypography } from "@/shared/ui/typography";

import { TENANT_CARD_CLASSES } from "./classes";
import { DEFAULT_DONUT_IMAGE } from "@/constants/images";
import type { TTenant } from "@/types/model/tenant";

export type TTenantCardPureProps = {
	tenant: Partial<Pick<TTenant, "logo" | "caption" | "name">>;
	submitActionName?: string;
	onSubmitActionClick?: VoidFunction;
	cancelActionName?: string;
	onCancelActionClick?: VoidFunction;
	className?: string;
	errorText?: string;
	currentTeamLabel?: string;
	isSwitchAction?: boolean;
};

export const TenantCardPure: FC<TTenantCardPureProps> = ({
	tenant,
	submitActionName,
	onSubmitActionClick,
	cancelActionName,
	onCancelActionClick,
	className,
	errorText,
	currentTeamLabel,
	isSwitchAction,
}) => {
	const identity = (
		<>
			<img className={TENANT_CARD_CLASSES.logo} src={tenant.logo?.url || DEFAULT_DONUT_IMAGE} alt="" />
			<BntTypography variantMapping={{ subtitle1: "span" }} variant="subtitle1" className={TENANT_CARD_CLASSES.name}>
				{tenant.caption || tenant.name}
			</BntTypography>
		</>
	);

	if (isSwitchAction && onSubmitActionClick) {
		return (
			<button type="button" className={className} onClick={onSubmitActionClick}>
				{identity}
				<ChevronRightRounded aria-hidden="true" />
			</button>
		);
	}

	return (
		<div className={className}>
			{identity}
			{currentTeamLabel && <BntTypography variant="caption">{currentTeamLabel}</BntTypography>}
			{errorText && (
				<BntTypography variant="caption" color="error">
					{errorText}
				</BntTypography>
			)}
			{(submitActionName || cancelActionName) && (
				<div className={TENANT_CARD_CLASSES.actions}>
					{submitActionName && (
						<BntRegularSecondaryButton variant="contained" onClick={onSubmitActionClick} noTransform>
							{submitActionName}
						</BntRegularSecondaryButton>
					)}
					{cancelActionName && (
						<BntCancelButton variant="outlined" onClick={onCancelActionClick} noTransform>
							{cancelActionName}
						</BntCancelButton>
					)}
				</div>
			)}
		</div>
	);
};
