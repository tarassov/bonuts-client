import type { TDialogPaperSx } from "@/shared/ui/dialog";

const GIVE_DONUT_DIALOG_WIDTH = 450;
const GIVE_DONUT_DIALOG_CONTENT_MIN_HEIGHT = 400;
const GIVE_DONUT_DIALOG_CONTENT_MARGIN = 3;

export const giveDonutDialogPaperSx: TDialogPaperSx = {
	width: { xs: "calc(100% - 24px)", sm: GIVE_DONUT_DIALOG_WIDTH },
	maxWidth: { xs: "calc(100% - 24px)", sm: "calc(100% - 64px)" },
	m: { xs: 1.5, sm: 4 },
	"& .bnt-dialog-box": {
		minHeight: GIVE_DONUT_DIALOG_CONTENT_MIN_HEIGHT,
	},
	"& .bnt-dialog-box > :last-child": {
		m: { xs: 2, sm: GIVE_DONUT_DIALOG_CONTENT_MARGIN },
	},
};
