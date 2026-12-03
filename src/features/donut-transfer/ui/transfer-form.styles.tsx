import { Box, Stack, styled, TextField } from "@mui/material";

export const TransferPanel = styled(Stack)(({ theme }) => ({
	backgroundColor: theme.palette.action.hover,
	borderRadius: theme.shape.borderRadius * 2,
	padding: theme.spacing(1),
}));

export const TransferMessagePanel = styled(TransferPanel, {
	shouldForwardProp: (prop) => prop !== "hasError",
})<{ hasError: boolean }>(({ theme, hasError }) => ({
	border: `1px solid ${hasError ? theme.palette.error.main : "transparent"}`,
	"&:focus-within": {
		borderColor: hasError ? theme.palette.error.main : theme.palette.primary.main,
	},
}));

export const TransferMessageInput = styled(Box)(({ theme }) => ({
	"& .tiptap": {
		...theme.typography.body1,
		minHeight: "3lh",
		maxHeight: "6lh",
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
		borderRadius: theme.shape.borderRadius,
	},
}));

export const TransferAmountIcon = styled(Box)(({ theme }) => ({
	display: "grid",
	placeItems: "center",
	width: 36,
	height: 36,
	flexShrink: 0,
	borderRadius: "50%",
	backgroundColor: theme.palette.action.selected,
	color: theme.palette.primary.main,
}));

export const TransferAmountInput = styled(TextField)(({ theme }) => ({
	width: theme.spacing(11),
	flexShrink: 0,
	"& .MuiInputBase-root": {
		backgroundColor: theme.palette.background.paper,
	},
	"& .MuiInputBase-input": {
		paddingBlock: theme.spacing(1),
		textAlign: "center",
		fontWeight: 700,
	},
}));
