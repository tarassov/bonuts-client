import { DASHBOARD_EVENTS_RESPONSE, mockDashboard } from "./support/dashboard-page";
import { expect, test, visitAuthorized } from "./support/fixtures";

for (const viewport of [
	{ width: 320, height: 720 },
	{ width: 1280, height: 720 },
]) {
	test.describe(`at ${viewport.width}px`, () => {
		test.use({ viewport });

		test("opens and updates comments within the feed card", async ({ page, api }) => {
			await page.clock.setFixedTime(new Date("2026-04-13T12:00:00Z"));
			mockDashboard(api);
			const event = DASHBOARD_EVENTS_RESPONSE.data[0];
			const firstComment = { id: 1, user_name: "Ольга Морозова", content: "Демо прошло идеально!", date_string_utc: "2026-04-13T08:10:00Z" };
			let comments = [firstComment, ...[2, 3, 4, 5, 6, 7].map((id) => ({ ...firstComment, id, content: `Ранний комментарий ${id}` }))];
			const attributes = { ...event.attributes, public: true, content: "Спасибо за подготовку релиза!" };

			api.mock("GET", "/events", () => ({
				body: { data: [{ ...event, attributes: { ...attributes, comments_count: comments.length } }] },
				headers: { "Per-Page": "1", Total: "1" },
			}));
			api.mock("GET", "/events/101", () => ({
				body: { data: { ...event, attributes: { ...attributes, comments_count: comments.length, comments } } },
			}));
			api.mock("POST", "/events/101/comments", (request) => {
				comments = [{ ...firstComment, id: 8, content: request.postDataJSON().text, date_string_utc: "2026-04-13T08:20:00Z" }, ...comments];
				return { body: {} };
			});

			await visitAuthorized(page, "/", { locale: "ru" });
			const card = page.getByTestId("event-card-public");
			const toggle = card.getByRole("button", { name: "комментарий", exact: true });
			await expect(toggle).toHaveAttribute("aria-expanded", "false");
			await expect(toggle).toHaveText("7");
			expect(api.calls("GET", "/events/101")).toHaveLength(0);

			await toggle.click();
			await expect(card.getByText(firstComment.content)).toBeVisible();
			const commentTime = card.getByText(/^\d{2}:\d{2}$/).first();
			await expect(commentTime).toBeVisible();
			const isMobile = viewport.width === 320;
			const history = card.getByRole("button", { name: "Показать все комментарии" });
			await expect(card.getByRole("listitem")).toHaveCount(3);
			await expect(history).toBeVisible();
			await expect(card.getByText("Ранний комментарий 4")).toHaveCount(0);
			await history.click();
			await expect(card.getByText("Ранний комментарий 4")).toBeVisible();
			await expect(card.getByRole("listitem")).toHaveCount(7);
			await expect(history).toHaveCount(0);
			await expect(card.getByRole("button", { name: "Открыть обсуждение целиком" })).toHaveCount(0);
			await expect(page.getByRole("dialog")).toHaveCount(0);
			const input = card.getByRole("textbox", { name: "Написать комментарий" });
			await expect(input).not.toBeFocused();
			const inputHeight = await input.evaluate((element) => element.parentElement?.getBoundingClientRect().height);
			expect(inputHeight).toBeLessThan(48);
			expect(await card.evaluate((element) => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
			const send = card.getByRole("button", { name: "Отправить" });
			await expect(send).toHaveCSS("width", "44px");
			await expect(send).toHaveCSS("height", "44px");
			await expect(send.locator("svg")).toBeVisible();
			const timeBounds = await commentTime.boundingBox();
			const sendBounds = await send.boundingBox();
			expect(sendBounds && timeBounds ? Math.abs(sendBounds.x + sendBounds.width - timeBounds.x - timeBounds.width) : Infinity).toBeLessThan(1);
			await input.fill("Спасибо, очень коллеги!");
			await input.evaluate((element) => {
				const text = element.querySelector("p")?.firstChild;
				if (text) element.ownerDocument.getSelection()?.setBaseAndExtent(text, "Спасибо,".length, text, "Спасибо, очень".length);
			});
			await card.getByRole("button", { name: "Выбрать эмодзи" }).click();
			await page.getByRole("button", { name: "🚀" }).click();
			await expect(input.getByRole("img", { name: "🚀" })).toBeVisible();
			await expect(input).toHaveText("Спасибо, коллеги!");
			await expect(input).toBeFocused();
			await input.press("Backspace");
			await expect(input.getByRole("img", { name: "🚀" })).toHaveCount(0);
			await card.getByRole("button", { name: "Выбрать эмодзи" }).click();
			await page.getByRole("button", { name: "⭐" }).click();
			await expect(input.getByRole("img", { name: "⭐" })).toBeVisible();
			await expect(input).toBeFocused();
			if (isMobile) {
				await send.click();
			} else {
				await input.press("Control+End");
				await input.press("Enter");
				await expect(input.locator("p")).toHaveCount(2);
				expect(api.calls("POST", "/events/101/comments")).toHaveLength(0);
				await input.press("Control+Enter");
			}
			const sticker = card.getByRole("listitem").getByRole("img", { name: "⭐" });
			await expect(sticker).toBeVisible();
			expect(await sticker.evaluate((image) => image.nextSibling?.textContent)).toBe(" коллеги!");
			expect(api.calls("POST", "/events/101/comments")[0]?.postDataJSON().text).toBe("Спасибо,:bonuts_star: коллеги!");
			await expect(toggle).toHaveText("8");
			await expect(input).toBeEmpty();
			await expect(input.getByRole("img")).toHaveCount(0);

			await toggle.click();
			await expect(toggle).toHaveAttribute("aria-expanded", "false");
			await expect(input).toHaveCount(0);
		});
		test("shows the full discussion immediately on the event page", async ({ page, api }) => {
			mockDashboard(api);
			const event = DASHBOARD_EVENTS_RESPONSE.data[0];
			const comments = [4, 3, 2, 1].map((id) => ({ id, user_name: "Ольга Морозова", content: `Комментарий ${id}` }));
			api.mock("GET", "/events/101", {
				body: { data: { ...event, attributes: { ...event.attributes, public: true, comments_count: comments.length, comments } } },
			});

			await visitAuthorized(page, "/event/101", { locale: "ru" });

			const card = page.getByTestId("event-card-public");
			await expect(card.getByRole("listitem")).toHaveCount(4);
			await expect(card.getByText("Комментарий 1", { exact: true })).toBeVisible();
			await expect(card.getByRole("textbox", { name: "Написать комментарий" })).toBeVisible();
			await expect(card.getByRole("button", { name: "Показать все комментарии" })).toHaveCount(0);
			expect(api.calls("GET", "/events/101")).toHaveLength(1);
		});
	});
}
