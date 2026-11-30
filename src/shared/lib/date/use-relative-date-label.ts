import { differenceInCalendarDays, lightFormat } from "date-fns";

import { useFormattedDate } from "./use-formatted-date";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_t, texts_y } from "@/services/localization/texts";

export function useRelativeDateLabel(date: Date): string {
	const { t } = useBntTranslate();
	const { getFormattedDate } = useFormattedDate();
	const daysAgo = differenceInCalendarDays(new Date(), date);

	if (daysAgo === 0 || daysAgo === 1) {
		const time = lightFormat(date, "HH:mm");
		const label = daysAgo === 0 ? texts_t.today_at_time : texts_y.yesterday_at_time;

		return t(label, { time });
	}

	return getFormattedDate(date, { day: "numeric", month: "long" });
}
