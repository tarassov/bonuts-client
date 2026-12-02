import { Box, styled } from "@mui/material";

export const EventCommentInput = styled(Box)(({ theme }) => ({
	flex: 1,
	minWidth: 0,
	borderRadius: theme.shape.borderRadius * 2,
	backgroundColor: theme.palette.action.hover,
	padding: theme.spacing(1, 1.5),
	"&:focus-within": {
		boxShadow: `0 0 0 1px ${theme.palette.primary.main}`,
	},
	"& .tiptap": {
		...theme.typography.body2,
		minHeight: 28,
		maxHeight: "4lh",
		overflowY: "auto",
		overflowWrap: "anywhere",
		outline: 0,
	},
	"& .tiptap p": {
		margin: 0,
	},
	"& .tiptap img": {
		display: "inline-block",
		verticalAlign: "middle",
		objectFit: "contain",
	},
	"& .tiptap .ProseMirror-selectednode": {
		outline: `2px solid ${theme.palette.primary.main}`,
		outlineOffset: -2,
	},
	"&:has(.tiptap p:only-child > .ProseMirror-trailingBreak:only-child)": {
		position: "relative",
		"&::before": {
			content: "attr(data-placeholder)",
			position: "absolute",
			color: theme.palette.text.secondary,
			pointerEvents: "none",
			...theme.typography.body2,
		},
	},
}));
