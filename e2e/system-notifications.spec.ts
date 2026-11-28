import { mockDashboard } from "./support/dashboard-page";
import { expect, test, viewports, visitAuthorized } from "./support/fixtures";

const notification = {
	id: 12,
	kind: "weekly_reward",
	message: "Новый бейдж: Командный игрок",
	path: null,
	read_at: null,
	created_at: "2026-04-13T08:00:00Z",
};

for (const viewport of viewports) {
	test.describe(viewport.name, () => {
		test.use({ viewport });

		test("shows the unread count, opens a non-link row and marks it read", async ({ page, api }) => {
			mockDashboard(api);
			let readAt: string | null = null;
			api.mock("GET", "/system_notifications", () => ({
				body: { data: [{ ...notification, read_at: readAt }], unread_count: readAt ? 0 : 1, next_before_id: null },
			}));
			api.mock("PATCH", "/system_notifications/12/read", () => {
				readAt = notification.created_at;
				return { body: { data: { ...notification, read_at: readAt } } };
			});
			await visitAuthorized(page, "/", { locale: "ru" });
			const bell = page.getByRole("button", { name: "Уведомления (1)", exact: true });
			await bell.click();
			const panel = page.getByRole("dialog", { name: "Уведомления" });
			await expect(panel.getByText(notification.message)).toBeVisible();
			await expect(panel.getByRole("link")).toHaveCount(0);
			await panel.getByRole("button", { name: "Отметить как прочитанное" }).click();
			await expect(panel.getByRole("button", { name: "Отметить как прочитанное" })).toHaveCount(0);
			await expect.poll(() => api.calls("PATCH", "/system_notifications/12/read").length).toBe(1);
			await page.keyboard.press("Escape");
			await expect(panel).toBeHidden();
			await expect(page.getByRole("button", { name: "Уведомления", exact: true })).toBeFocused();
		});
	});
}

test("refreshes on cable delivery and requests the next cursor when it enters view", async ({ page, api }) => {
	mockDashboard(api);
	let unread = false;
	let broadcast: VoidFunction | undefined;
	await page.routeWebSocket(/\/cable$/, (socket) => {
		socket.send(JSON.stringify({ type: "welcome" }));
		socket.onMessage((raw) => {
			const message = JSON.parse(String(raw));
			if (message.command !== "subscribe") return;

			socket.send(JSON.stringify({ type: "confirm_subscription", identifier: message.identifier }));
			broadcast = () => socket.send(JSON.stringify({ identifier: message.identifier, message: { data: notification } }));
		});
	});
	api.mock("GET", "/system_notifications", (request) => {
		const isOlder = new URL(request.url()).searchParams.get("before_id") === "12";
		if (isOlder) {
			return { body: { data: [{ ...notification, id: 11, message: "Предыдущее уведомление", read_at: notification.created_at }], unread_count: 1, next_before_id: null } };
		}

		return { body: { data: unread ? [notification] : [], unread_count: unread ? 1 : 0, next_before_id: unread ? 12 : null } };
	});
	await visitAuthorized(page, "/", { locale: "ru" });
	await page.getByRole("button", { name: "Уведомления", exact: true }).click();
	await expect(page.getByText("Пока нет уведомлений")).toBeVisible();
	await expect.poll(() => api.calls("GET", "/system_notifications").length).toBeGreaterThan(1);
	unread = true;
	broadcast?.();
	const panel = page.getByRole("dialog", { name: "Уведомления" });
	await expect(panel.getByText(notification.message)).toBeVisible();
	await expect(panel.getByText("Предыдущее уведомление")).toBeVisible();
});

test("opens a request for an employee and shows the comments on a profile photo", async ({ page, api }) => {
	mockDashboard(api);
	api.mock("GET", "/system_notifications", {
		body: {
			data: [
				{ ...notification, id: 14, kind: "request_status_changed", path: "requests/21", message: "Изменился статус запроса «Сертификат»" },
				{ ...notification, id: 13, kind: "comment_reply", path: "profile_pictures/4", message: "Новый ответ на комментарий от Анны" },
			],
			unread_count: 2,
			next_before_id: null,
		},
	});
	api.mock("GET", "/requests/21", {
		body: { data: { id: "21", attributes: { donut_name: "Сертификат", name: "Tony Stark", status: 1, created_at: notification.created_at } } },
	});
	api.mock("GET", "/profile_pictures/4", {
		body: {
			data: {
				image: { url: "data:image/gif;base64,R0lGODlhAQABAAAAACw=", preview: { url: null }, thumb: { url: null } },
				comments: [{ id: 23, user_name: "Анна", content: "Спасибо за фото!" }],
			},
		},
	});
	await visitAuthorized(page, "/", { locale: "ru" });
	const bell = page.getByRole("button", { name: "Уведомления (2)", exact: true });
	await bell.click();
	await page.getByRole("button", { name: /Изменился статус запроса/ }).click();
	const request = page.getByRole("dialog", { name: "Сертификат" });
	await expect(request.getByText("В обработке")).toBeVisible();
	await request.getByRole("button", { name: "Закрыть" }).click();
	await bell.click();
	await page.getByRole("button", { name: /Новый ответ на комментарий/ }).click();
	await expect(page.getByText("Спасибо за фото!")).toBeVisible();
});
