import { DASHBOARD_EVENTS_RESPONSE, mockDashboard } from "./support/dashboard-page";
import { expect, test, viewports, visitAuthorized } from "./support/fixtures";

const event = DASHBOARD_EVENTS_RESPONSE.data[0];
const firstPin = { ...event, attributes: { ...event.attributes, public: true, pinned: true, content: "Спасибо за подготовку релиза!" } };
const secondPin = { ...firstPin, id: "102", attributes: { ...firstPin.attributes, id: 102, content: "Спасибо за помощь с демо!" } };

for (const viewport of viewports) {
	test.describe(viewport.name, () => {
		test.use({ viewport });

		test("posts a sticker and updates the pinned discussion and its count", async ({ page, api }) => {
			mockDashboard(api);
			const sticker = ":bonuts_well_made:";
			const comments: Array<{ id: number; user_name: string; content: string }> = [];
			const pinnedAttributes = () => ({ ...firstPin.attributes, comments_count: comments.length });

			api.mock("GET", "/events/pinned", () => ({
				body: { data: [{ ...firstPin, attributes: pinnedAttributes() }] },
			}));
			api.mock("GET", "/events/101", () => ({
				body: { data: { ...firstPin, attributes: { ...pinnedAttributes(), comments } } },
			}));
			api.mock("POST", "/events/101/comments", (request) => {
				const { text } = request.postDataJSON();
				comments.unshift({ id: 1, user_name: "Тони Старк", content: text });
				return { body: {} };
			});

			await visitAuthorized(page, "/", { locale: "ru" });
			await page.getByTestId("pinned-events-strip-body").click();
			const panel = page.getByTestId("pinned-events-panel");
			const toggle = panel.getByRole("button", { name: "комментарий", exact: true });
			await expect(toggle).toHaveText("0");
			await toggle.click();
			const input = panel.getByRole("textbox", { name: "Написать комментарий" });
			const draftSticker = input.getByRole("img", { name: "Крепко сделано", exact: true });
			await expect(input).toBeVisible();

			await panel.getByRole("button", { name: "Выбрать эмодзи" }).click();
			await page.getByRole("button", { name: "Крепко сделано", exact: true }).click();
			await expect(draftSticker).toBeVisible();
			await panel.getByRole("button", { name: "Отправить" }).click();

			await expect(draftSticker).toHaveCount(0);
			await expect(input).toBeEmpty();
			await expect(panel.getByRole("img", { name: "Крепко сделано" })).toBeVisible();
			await expect(toggle).toHaveText("1");
			expect(api.calls("POST", "/events/101/comments").map((request) => request.postDataJSON())).toEqual([{ tenant: "test-tenant", text: sticker }]);
			await toggle.click();
			await expect(toggle).toHaveText("1");
		});

		test("keeps keyboard focus while switching pinned posts", async ({ page, api }) => {
			mockDashboard(api);
			api.mock("GET", "/events/pinned", { body: { data: [firstPin, secondPin] } });
			api.mock("GET", "/events/101", { body: { data: { ...firstPin, attributes: { ...firstPin.attributes, comments: [] } } } });

			await visitAuthorized(page, "/", { locale: "ru" });
			await page.getByTestId("pinned-events-strip-body").click();
			const panel = page.getByTestId("pinned-events-panel");
			const toggle = panel.getByRole("button", { name: "комментарий", exact: true });
			const input = panel.getByRole("textbox", { name: "Написать комментарий" });
			await toggle.click();
			await expect(input).toBeVisible();

			const secondDot = panel.getByRole("button", { name: "Следующее закреплённое" }).nth(1);
			await secondDot.press("Enter");
			await expect(secondDot).toBeFocused();
			await expect(panel.getByText(secondPin.attributes.content)).toBeVisible();
			await expect(toggle).toHaveAttribute("aria-expanded", "false");
			await expect(input).toHaveCount(0);

			const listButton = panel.getByRole("button", { name: "Все закреплённые" });
			await listButton.press("Enter");
			await panel
				.getByTestId("pinned-events-list")
				.getByRole("button", { name: /Спасибо за подготовку релиза/ })
				.press("Enter");
			await expect(listButton).toBeFocused();
			await expect(panel.getByText(firstPin.attributes.content)).toBeVisible();
		});
	});
}
