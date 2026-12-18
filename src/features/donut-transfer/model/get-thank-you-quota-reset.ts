export function getThankYouQuotaReset(error: unknown): Date | undefined {
	if (!error || typeof error !== "object" || !("status" in error) || error.status !== 429 || !("data" in error)) return;

	const { data } = error;
	if (!data || typeof data !== "object" || !("code" in data) || data.code !== "ai_token_limit_exceeded" || !("periods" in data) || !Array.isArray(data.periods)) return;

	const resetTimes = data.periods.flatMap((period: unknown) => {
		if (!period || typeof period !== "object" || !("resets_at" in period) || typeof period.resets_at !== "string") return [];
		const resetTime = Date.parse(period.resets_at);

		return Number.isFinite(resetTime) ? [resetTime] : [];
	});

	return resetTimes.length ? new Date(Math.max(...resetTimes)) : undefined;
}
