import { useState } from "react";

import { parseCommentArt } from "@/entities/event";

import { getThankYouQuotaReset } from "./get-thank-you-quota-reset";
import { usePostAiThankYouMessagesMutation } from "@/services/api/bonuts-api";

const MAX_PROMPT_LENGTH = 1000;

export function useTransferAiDraft(tenant: string | null | undefined, recipientId: number, message: string, onChange: (message: string) => void) {
	const [isHelpOpen, setIsHelpOpen] = useState(false);
	const [draft, setDraft] = useState("");
	const [originalMessage, setOriginalMessage] = useState<string>();
	const [generate, { isLoading, error, reset }] = usePostAiThankYouMessagesMutation();
	const isUnavailable = Boolean(error && "status" in error && error.status === 403);
	const isRateLimited = Boolean(error && "status" in error && error.status === 429);
	const quotaReset = getThankYouQuotaReset(error);

	const requestDraft = async () => {
		if (!tenant || isLoading || isUnavailable) return;

		const prompt = parseCommentArt(message)
			.map((part) => (part.kind === "text" ? part.text : part.kind === "emoji" ? part.symbol : ""))
			.join("")
			.trim();
		const boundedPrompt = Array.from(prompt).slice(0, MAX_PROMPT_LENGTH).join("");

		try {
			const { data } = await generate({ tenant, aiThankYouRequest: { recipient_id: recipientId, prompt: boundedPrompt || undefined } }).unwrap();
			setDraft(data.message.trim());
		} catch {
			// The mutation state provides feedback while preserving a previous draft.
		}
	};

	const dismissDraft = () => {
		setDraft("");
		reset();
	};

	const insertDraft = () => {
		setOriginalMessage(message);
		onChange(draft);
		dismissDraft();
	};

	const restoreMessage = () => {
		if (originalMessage === undefined) return;

		onChange(originalMessage);
		setOriginalMessage(undefined);
	};

	return {
		draft,
		error,
		isHelpOpen,
		isLoading,
		isUnavailable,
		isRateLimited,
		quotaReset,
		canRestore: originalMessage !== undefined,
		openHelp: () => setIsHelpOpen(true),
		requestDraft,
		dismissDraft,
		insertDraft,
		restoreMessage,
	};
}
