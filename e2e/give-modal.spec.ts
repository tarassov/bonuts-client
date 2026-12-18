import { DASHBOARD_EVENTS_RESPONSE, mockDashboard, mockGiveDonuts } from "./support/dashboard-page";
import { expect, test, viewports, visitAuthorized } from "./support/fixtures";
import { TENANT_RESPONSE } from "./support/fixtures/tenant-response";

for (const viewport of viewports)
	test.describe(viewport.name, () => {
		test.use({ viewport });
		test("closes on cancel and opens with an empty draft", async ({ page, api }) => {
			mockDashboard(api);
			mockGiveDonuts(api);
			await visitAuthorized(page, "/", { locale: "ru" });

			const give = page.getByTestId("event-feed-give-button");
			const dialog = page.getByRole("dialog");
			const comment = dialog.getByRole("textbox", { name: /комментарий/i });
			const amount = dialog.getByRole("spinbutton", { name: /пончики/i });
			await give.click();
			await dialog.getByText("Pepper Potts", { exact: true }).click();
			await expect(dialog.getByRole("button", { name: "Помощь с текстом" })).toHaveCount(0);
			await amount.fill("3");
			await comment.fill("Спасибо за помощь!");
			await dialog.getByRole("button", { name: "Отмена" }).click();
			await expect(dialog).toHaveCount(0);
			expect(api.calls("POST", "/account_operations/transfer")).toHaveLength(0);

			await give.click();
			await dialog.getByText("Pepper Potts", { exact: true }).click();
			await expect(amount).toHaveValue("1");
			await expect(comment).toBeEmpty();
		});
		test("previews an AI draft and sends only the edited message on submit", async ({ page, api }) => {
			mockDashboard(api);
			mockGiveDonuts(api);
			api.mock("GET", "/tenant/current", {
				body: { data: { ...TENANT_RESPONSE.data, attributes: { ...TENANT_RESPONSE.data.attributes, feature_flags: ["ai_support"] } } },
			});
			const draft = "Thank you for helping with the release!";
			api.mock("POST", "/ai/thank_you_messages", { body: { data: { message: draft } } });

			await visitAuthorized(page, "/", { locale: "ru" });
			await page.getByTestId("event-feed-give-button").click();
			const dialog = page.getByRole("dialog");
			await dialog.getByText("Pepper Potts", { exact: true }).click();
			const comment = dialog.getByRole("textbox", { name: /комментарий/i });
			const originalMessage = "Помощь с релизом. Напиши по-английски.";
			await dialog.getByRole("button", { name: "Помощь с текстом" }).click();
			await expect(comment).toBeFocused();
			await comment.fill(originalMessage);
			await dialog.getByRole("button", { name: "Предложить текст", exact: true }).click();
			await expect(dialog.getByText(draft)).toBeVisible();
			expect(api.calls("POST", "/ai/thank_you_messages").map((request) => request.postDataJSON())).toEqual([{ recipient_id: 2, prompt: originalMessage }]);
			await expect(comment).toHaveText(originalMessage);
			api.mock("POST", "/ai/thank_you_messages", {
				status: 429,
				body: {
					code: "ai_token_limit_exceeded",
					periods: [
						{ period: "daily", resets_at: "2030-05-07T12:00:00Z" },
						{ period: "weekly", resets_at: "2030-05-13T12:00:00Z" },
					],
				},
			});
			await dialog.getByRole("button", { name: "Ещё вариант" }).click();
			await expect(dialog.getByRole("alert")).toContainText(/Лимит ИИ исчерпан.*13 мая/);
			await expect(dialog.getByText(draft)).toBeVisible();
			await dialog.getByRole("button", { name: "Вставить" }).click();
			await expect(comment).toHaveText(draft);
			expect(api.calls("POST", "/account_operations/transfer")).toHaveLength(0);

			await dialog.getByRole("button", { name: "Вернуть мой текст" }).click();
			await expect(comment).toHaveText(originalMessage);
			api.mock("POST", "/ai/thank_you_messages", { body: { data: { message: draft } } });
			await dialog.getByRole("button", { name: "Предложить текст", exact: true }).click();
			await dialog.getByRole("button", { name: "Вставить" }).click();

			const editedMessage = `${draft} It made a real difference.`;
			await comment.fill(editedMessage);
			await dialog.getByTestId("form-submit-button").click();
			await expect(dialog).toContainText("Пончики уже в пути");
			expect(api.calls("POST", "/account_operations/transfer")[0].postDataJSON()).toMatchObject({ comment: editedMessage });
		});
		test("validates the amount and sends donuts with emoji and a sticker", async ({ page, api }) => {
			mockDashboard(api);
			mockGiveDonuts(api);
			await visitAuthorized(page, "/", { locale: "ru" });
			await page.getByTestId("event-feed-give-button").click();
			const dialog = page.getByRole("dialog");
			await expect(dialog).toContainText("Доставка пончиков");
			await dialog.getByText("Pepper Potts", { exact: true }).click();
			await expect(dialog).toContainText("Отправляем");
			await expect(dialog).toContainText("Pepper Potts");
			await expect(dialog.locator(".MuiAvatar-root")).toBeVisible();
			await expect(dialog).toContainText("Допустимая сумма: от 1 до 12");
			const amount = dialog.locator('input[name="amount"]');
			const submit = dialog.getByTestId("form-submit-button");
			await amount.fill("0");
			await expect(dialog).toContainText("Минимальное значение - 1");
			await expect(submit).toBeDisabled();
			await amount.fill("13");
			await expect(dialog).toContainText("Максимальное значение - 12");
			await expect(submit).toBeDisabled();
			await amount.fill("12");
			const comment = dialog.getByRole("textbox", { name: /комментарий/i });
			await expect(dialog.getByText("0", { exact: true })).toBeVisible();
			await comment.fill("  12345678❤️  ");
			await expect(dialog.getByText("9", { exact: true })).toBeVisible();
			await expect(submit).toBeDisabled();
			await comment.fill("12345678❤️");
			await dialog.getByRole("button", { name: "Выбрать эмодзи" }).click();
			await page.getByRole("button", { name: "⭐" }).click();
			await expect(comment.getByRole("img", { name: "⭐" })).toBeVisible();
			await expect(dialog.getByText("10", { exact: true })).toBeVisible();
			await expect(submit).toBeEnabled();
			await comment.fill("Thanks for keeping the team aligned.");
			await comment.evaluate((element) => {
				element.focus();
				const text = element.querySelector("p")?.firstChild;
				if (text) element.ownerDocument.getSelection()?.collapse(text, "Thanks".length);
			});
			await dialog.getByRole("button", { name: "Выбрать эмодзи" }).click();
			await page.getByRole("button", { name: "👏" }).click();
			await expect(comment).toHaveText("Thanks👏 for keeping the team aligned.");
			await expect(comment).toBeFocused();
			await dialog.getByRole("button", { name: "Выбрать эмодзи" }).click();
			await page.getByRole("button", { name: "🚀" }).click();
			await expect(comment.getByRole("img", { name: "🚀" })).toBeVisible();
			await expect(comment).toBeFocused();
			await comment.press("Backspace");
			await expect(comment.getByRole("img", { name: "🚀" })).toHaveCount(0);
			await dialog.getByRole("button", { name: "Выбрать эмодзи" }).click();
			await page.getByRole("button", { name: "⭐" }).click();
			await expect(comment.getByRole("img", { name: "⭐" })).toBeVisible();
			await expect(page.getByRole("button", { name: "👏" })).toBeHidden();
			await expect(comment).toHaveText("Thanks👏 for keeping the team aligned.");

			api.mock("GET", "/events", () => ({
				body: {
					data: DASHBOARD_EVENTS_RESPONSE.data.map((event) => ({
						...event,
						attributes: { ...event.attributes, public: true, content: api.calls("POST", "/account_operations/transfer")[0]?.postDataJSON().comment },
					})),
				},
				headers: { "Per-Page": "1", Total: "1" },
			}));
			await expect(submit).toBeEnabled();
			await submit.click();
			await expect(dialog).toContainText("Пончики уже в пути");
			await expect(dialog.getByRole("button", { name: "Закрыть", exact: true })).toBeVisible();
			const transfers = api.calls("POST", "/account_operations/transfer");
			expect(transfers).toHaveLength(1);
			expect(transfers[0].postDataJSON()).toMatchObject({ comment: "Thanks👏:bonuts_star: for keeping the team aligned." });
			await dialog.getByRole("button", { name: "Закрыть", exact: true }).click();
			const sticker = page.getByTestId("event-card-public").getByRole("img", { name: "⭐" });
			await expect(sticker).toBeVisible();
			expect(await sticker.evaluate((image) => image.nextSibling?.textContent)).toBe(" for keeping the team aligned.");
		});
	});
