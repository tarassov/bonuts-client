import { alpha, styled } from "@mui/material/styles";

import { TENANT_CARD_CLASSES } from "./classes";
import { TenantCardPure } from "./tenant-card-pure";
import { cl } from "@/themes/helper";

export const TenantCardStyled = styled(TenantCardPure)(({ theme, currentTeamLabel, isSwitchAction }) => ({
	display: "grid",
	gridTemplateColumns: "auto minmax(0, 1fr) auto",
	alignItems: "center",
	gap: theme.spacing(1.5),
	width: "100%",
	padding: theme.spacing(1.5),
	backgroundColor: currentTeamLabel ? alpha(theme.palette.primary.main, theme.palette.action.selectedOpacity) : theme.palette.background.paper,
	color: theme.palette.text.primary,
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: theme.shape.borderRadius,
	textAlign: "start",
	...(isSwitchAction && {
		cursor: "pointer",
		"&:hover": { backgroundColor: theme.palette.action.hover },
		"&:focus-visible": { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
	}),
	[cl(TENANT_CARD_CLASSES.logo)]: {
		width: theme.spacing(5),
		height: theme.spacing(5),
		objectFit: "contain",
	},
	[cl(TENANT_CARD_CLASSES.name)]: {
		overflowWrap: "anywhere",
	},
	[cl(TENANT_CARD_CLASSES.actions)]: {
		display: "flex",
		flexWrap: "wrap",
		gap: theme.spacing(1),
		[theme.breakpoints.down("sm")]: {
			gridColumn: "1 / -1",
		},
	},
}));
