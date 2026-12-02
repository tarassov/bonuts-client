import * as Yup from "yup";

import { present } from "@/shared/lib/type-guards";

import { parseCommentArt } from "@/entities/event";

import type { TTransferForm } from "./transfer.types";
import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { texts_c, texts_m } from "@/services/localization/texts";

export const MIN_TRANSFER_COMMENT_LENGTH = 10;
const INLINE_STICKER_PLACEHOLDER = "\uFFFC";
const segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter() : undefined;

export function getTransferMessageLength(message: string): number {
	const text = parseCommentArt(message)
		.map((part) => (part.kind === "text" ? part.text : part.kind === "emoji" ? part.symbol : INLINE_STICKER_PLACEHOLDER))
		.join("")
		.trim();

	return segmenter ? Array.from(segmenter.segment(text)).length : Array.from(text).length;
}

export const useTransferValidation = (maxAmount?: number) => {
	const { translate } = useBntTranslate();
	const formSchema = Yup.object<TTransferForm>().shape({
		amount: present(maxAmount)
			? Yup.number()
					.transform((val, orig) => (orig === "" ? undefined : val))
					.required(translate("Required"))
					.nullable()
					.min(1, `${translate(texts_m.min_amount_is, { capitalize: true })} ${1}`)
					.max(maxAmount, `${translate(texts_m.max_amount_is, { capitalize: true })} ${maxAmount}`)
			: Yup.number().min(1),
		comment: Yup.string()
			.trim()
			.required(translate(texts_c.comment_is_required, { capitalize: true }))
			.test("min-visible-length", translate(texts_c.comment_min_length, { min: MIN_TRANSFER_COMMENT_LENGTH }), (value) => !value || getTransferMessageLength(value) >= MIN_TRANSFER_COMMENT_LENGTH),
	});

	return { formSchema };
};
