import { alpha, styled } from "@mui/material/styles";

import { present } from "@/shared/lib/type-guards";

import { EVENT_CARD_CLASSES } from "./classes";
import type { EventCardProps } from "./event-card";
import { EventCard } from "./event-card";
import { cl } from "@/themes/helper";

type TEventCardStyledProps = EventCardProps & {
	bodyMaxHeight?: string | number;
	maxWidth?: string | number;
};

export const EventCardStyled = styled(EventCard, {
	shouldForwardProp: (prop) => prop !== "bodyMaxHeight" && prop !== "maxWidth",
})<TEventCardStyledProps>(({ theme, bodyMaxHeight = 300, maxWidth = 700, post }) => {
	const isNotification = !post.public;
	const hasImages = present(post.images);

	return {
		container: "event-card / inline-size",
		width: "100%",
		backgroundColor: isNotification ? alpha(theme.palette.accent.main, 0.05) : theme.palette.background.paper,
		border: `1px solid ${theme.palette.divider}`,
		color: theme.palette.text.primary,
		maxWidth,
		borderRadius: 16,
		boxShadow: "none",
		"@media (hover: hover)": {
			"&:hover": {
				borderColor: alpha(theme.palette.primary.main, 0.32),
			},
		},
		"@media (hover: hover) and (prefers-reduced-motion: no-preference)": {
			transition: theme.transitions.create(["border-color", "transform"], { duration: theme.transitions.duration.shorter }),
			"&:hover": { transform: isNotification ? "none" : "translateY(-2px)" },
		},
		[cl(EVENT_CARD_CLASSES.cardRoot)]: {
			borderRadius: 16,
			overflow: "hidden",
		},
		[cl(EVENT_CARD_CLASSES.cardContent)]: {
			maxHeight: hasImages ? "none" : bodyMaxHeight,
			overflow: hasImages ? "visible" : "auto",
			padding: theme.spacing(1.5, 2, 2),
			[theme.breakpoints.up("sm")]: { padding: theme.spacing(1.5, 2.5, 2) },
			// on touch screens a nested scroller captures the tap and slides the recognition line
			// away under the finger, so the card simply grows with its text
			[theme.breakpoints.down("md")]: {
				maxHeight: "none",
				overflow: "visible",
			},
		},
		[cl(EVENT_CARD_CLASSES.cardEditForm)]: {
			"& .MuiTextField-root": {
				margin: theme.spacing(1),
				width: "90%",
			},
		},
		[cl(EVENT_CARD_CLASSES.cardBodyText)]: {
			overflowWrap: "anywhere",
			lineHeight: 1.65,
			color: theme.palette.text.primary,
		},
		[cl(EVENT_CARD_CLASSES.expand)]: {
			transform: "rotate(0deg)",
			transition: theme.transitions.create("transform", {
				duration: theme.transitions.duration.shortest,
			}),
		},
		[cl(EVENT_CARD_CLASSES.expandOpened)]: {
			transform: "rotate(180deg)",
		},
	};
});
