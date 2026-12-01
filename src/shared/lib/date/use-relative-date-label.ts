import { differenceInCalendarDays, lightFormat } from "date-fns";

import { useFormattedDate } from "./use-formatted-date";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_y } from "@/services/localization/texts";

export function useRelativeDateLabel(date?: Date): string {
	const { t } = useBntTranslate();
	const { getFormattedDate } = useFormattedDate();
	if (!date || Number.isNaN(date.getTime())) return "";

	const daysAgo = differenceInCalendarDays(new Date(), date);

	if (daysAgo === 0) return lightFormat(date, "HH:mm");
	if (daysAgo === 1) return t(texts_y.yesterday_at_time, { time: lightFormat(date, "HH:mm") });

	return getFormattedDate(date, { day: "numeric", month: "long" });
}
