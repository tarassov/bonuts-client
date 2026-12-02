import { alpha, styled } from "@mui/material/styles";

import { BntCardActions } from "@/shared/ui/card";

import { EVENT_CARD_CLASSES } from "./classes";
import { cl } from "@/themes/helper";

export const EventCardActionsRoot = styled(BntCardActions)(({ theme }) => ({
	display: "flex",
	alignItems: "center",
	flexWrap: "wrap",
	gap: theme.spacing(0.5),
	padding: theme.spacing(1, 2, 1.5),
	borderTop: `1px solid ${theme.palette.divider}`,
	[theme.breakpoints.up("sm")]: { padding: theme.spacing(1, 2.5, 1.5) },
	marginRight: 0,
	[cl(EVENT_CARD_CLASSES.iconCaption)]: {
		minWidth: "10px",
		fontSize: "13px",
		fontWeight: 500,
		fontVariantNumeric: "tabular-nums",
		color: theme.palette.text.secondary,
	},
	[cl(EVENT_CARD_CLASSES.cardDateCaption)]: {
		marginLeft: "auto",
		color: theme.palette.text.secondary,
	},
	[cl(EVENT_CARD_CLASSES.cardActionGroup)]: {
		display: "inline-flex",
		alignItems: "center",
		gap: theme.spacing(0.5),
	},
	[cl(EVENT_CARD_CLASSES.cardActionButton)]: {
		minWidth: 40,
		minHeight: 40,
		padding: theme.spacing(0.5, 1),
		gap: theme.spacing(0.5),
		borderRadius: 20,
		backgroundColor: theme.palette.action.hover,
		"&.Mui-focusVisible": { outline: `2px solid ${theme.palette.text.secondary}`, outlineOffset: -2 },
		"& svg": { fontSize: 18 },
		'&[aria-expanded="true"]': {
			color: theme.palette.primary.dark,
			backgroundColor: alpha(theme.palette.primary.main, 0.1),
			boxShadow: `inset 0 0 0 1px ${alpha(theme.palette.primary.main, 0.32)}`,
			"& .icon-caption": { color: "inherit" },
		},
		color: theme.palette.text.secondary,
		transition: theme.transitions.create(["color", "opacity", "background-color"]),
		"&:hover": {
			color: theme.palette.text.primary,
			opacity: 1,
		},
	},
	[cl(EVENT_CARD_CLASSES.liked)]: {
		color: theme.palette.primary.dark,
		backgroundColor: alpha(theme.palette.primary.main, 0.14),
		"& .icon-caption": { color: theme.palette.text.primary },
		"&:hover": { backgroundColor: alpha(theme.palette.primary.main, 0.2) },
	},
}));
