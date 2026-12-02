import { DASHBOARD_EVENTS_RESPONSE, mockDashboard } from "./support/dashboard-page";
import { expect, test, viewports, visitAuthorized } from "./support/fixtures";
import { TENANT_RESPONSE } from "./support/fixtures/tenant-response";

const expectedTenant = TENANT_RESPONSE.data.attributes.name;
const expectedSubscription = { channel: "SystemNotificationsChannel", tenant: expectedTenant };

function expectRequestTenant(url: string) {
	expect(new URL(url).searchParams.getAll("tenant"), "Request tenant").toEqual([expectedTenant]);
}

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
		test.use({ viewport, timezoneId: "Europe/Moscow" });

		test("marks an unread notification when following its event link", async ({ page, api }) => {
			mockDashboard(api);
			const eventNotification = { ...notification, kind: "donuts_received", path: "/event/101" };
			let readAt: string | null = null;
			api.mock("GET", "/system_notifications/unread", () => ({
				body: { data: readAt ? [] : [eventNotification], unread_count: readAt ? 0 : 1, next_before_id: null },
			}));
			api.mock("PATCH", "/system_notifications/12/read", (request) => {
				expectRequestTenant(request.url());
				readAt = notification.created_at;
				return { body: { data: { ...eventNotification, read_at: readAt } } };
			});
			api.mock("GET", "/events/101", { body: { data: DASHBOARD_EVENTS_RESPONSE.data[0] } });

			await visitAuthorized(page, "/", { locale: "ru" });
			await page.getByRole("button", { name: "Уведомления (1)", exact: true }).click();
			await page.getByRole("link", { name: new RegExp(eventNotification.message) }).click();

			await expect(page).toHaveURL(/\/event\/101$/);
			await expect.poll(() => api.calls("PATCH", "/system_notifications/12/read").length).toBe(1);
		});

		test("marks all notifications as read from the top of the panel", async ({ page, api }) => {
			mockDashboard(api);
			const notifications = [notification, { ...notification, id: 11, message: "Предыдущее уведомление" }];
			let isFeedRead = false;
			api.mock("GET", "/system_notifications/unread", () => ({
				body: { data: isFeedRead ? [] : notifications, unread_count: isFeedRead ? 0 : notifications.length, next_before_id: null },
			}));
			api.mock("PATCH", "/system_notifications/read_all", (request) => {
				expectRequestTenant(request.url());
				isFeedRead = true;
				return { status: 204, body: undefined };
			});

			await visitAuthorized(page, "/", { locale: "ru" });
			await page.getByRole("button", { name: "Уведомления (2)", exact: true }).click();
			const panel = page.getByRole("dialog", { name: "Уведомления" });
			await expect(panel.getByRole("listitem")).toHaveCount(2);
			await panel.getByRole("button", { name: "Прочитать все" }).click();

			await expect(panel.getByText("Нет непрочитанных уведомлений")).toBeVisible();
			await expect(panel.getByRole("listitem")).toHaveCount(0);
			await expect(panel.getByRole("button", { name: "Прочитать все" })).toHaveCount(0);
			await expect(panel.getByRole("button", { name: "Закрыть" })).toBeFocused();
			await page.keyboard.press("Escape");
			await expect(page.getByRole("button", { name: "Уведомления", exact: true })).toBeVisible();
		});

		test("shows notification dates relative to the local calendar day", async ({ page, api }) => {
			mockDashboard(api);
			await page.clock.setFixedTime(new Date("2026-10-22T21:15:00Z"));
			await page.routeWebSocket(/\/cable$/, (socket) => {
				socket.send(JSON.stringify({ type: "welcome" }));
			});
			api.mock("GET", "/system_notifications/unread", {
				body: {
					data: [
						{ ...notification, id: 14, created_at: "2026-10-22T21:00:00Z" },
						{ ...notification, id: 13, created_at: "2026-10-22T12:00:00Z" },
						{ ...notification, created_at: "2026-10-20T12:00:00Z" },
					],
					unread_count: 3,
					next_before_id: null,
				},
			});

			await visitAuthorized(page, "/", { locale: "ru" });
			await page.getByRole("button", { name: "Уведомления (3)", exact: true }).click();

			const panel = page.getByRole("dialog", { name: "Уведомления" });
			await expect(panel.locator("time")).toHaveText(["00:00", "Вчера в 15:00", "20 октября"]);
		});

		test("marks a non-link notification read while a stale refresh is in flight", async ({ page, api }) => {
			mockDashboard(api);
			let readAt: string | null = null;
			let releaseRefresh!: VoidFunction;
			const pendingRefresh = new Promise<void>((resolve) => {
				releaseRefresh = resolve;
			});
			let hasConfirmedSubscription = false;
			await page.routeWebSocket(/\/cable$/, (socket) => {
				socket.send(JSON.stringify({ type: "welcome" }));
				socket.onMessage((raw) => {
					const message = JSON.parse(String(raw));
					if (message.command !== "subscribe") return;

					expect(JSON.parse(message.identifier)).toEqual(expectedSubscription);
					if (hasConfirmedSubscription) return;

					hasConfirmedSubscription = true;
					socket.send(JSON.stringify({ type: "confirm_subscription", identifier: message.identifier }));
				});
			});
			api.mock("GET", "/system_notifications/unread", async (request) => {
				expectRequestTenant(request.url());
				const body = { data: readAt ? [] : [notification], unread_count: readAt ? 0 : 1, next_before_id: null };
				if (api.calls("GET", "/system_notifications/unread").length === 2) await pendingRefresh;

				return { body };
			});
			api.mock("PATCH", "/system_notifications/12/read", (request) => {
				expectRequestTenant(request.url());
				readAt = notification.created_at;
				return { body: { data: { ...notification, read_at: readAt } } };
			});
			const bell = page.getByRole("button", { name: "Уведомления (1)", exact: true });
			const panel = page.getByRole("dialog", { name: "Уведомления" });
			const markAsRead = panel.getByRole("button", { name: "Отметить как прочитанное" });
			try {
				await visitAuthorized(page, "/", { locale: "ru" });
				await bell.click();
				await expect(panel.getByText(notification.message)).toBeVisible();
				await expect(panel.getByRole("link")).toHaveCount(0);
				await expect.poll(() => api.calls("GET", "/system_notifications/unread").length).toBe(2);
				await markAsRead.click();
				await expect(panel.getByText(notification.message)).toHaveCount(0);
			} finally {
				releaseRefresh();
			}
			await page.keyboard.press("Escape");
			await expect(panel).toBeHidden();
			await expect(page.getByRole("button", { name: "Уведомления", exact: true })).toBeFocused();
			expect(api.calls("PATCH", "/system_notifications/12/read")).toHaveLength(1);
		});
	});
}

test("refreshes loaded notifications when another tab marks one read", async ({ page, api }) => {
	mockDashboard(api);
	let hasNotifications = false;
	let olderReadAt: string | null = null;
	let broadcast: VoidFunction | undefined;
	await page.routeWebSocket(/\/cable$/, (socket) => {
		socket.send(JSON.stringify({ type: "welcome" }));
		socket.onMessage((raw) => {
			const message = JSON.parse(String(raw));
			if (message.command !== "subscribe") return;

			expect(JSON.parse(message.identifier)).toEqual(expectedSubscription);
			socket.send(JSON.stringify({ type: "confirm_subscription", identifier: message.identifier }));
			broadcast = () => socket.send(JSON.stringify({ identifier: message.identifier, message: { data: notification } }));
		});
	});
	api.mock("GET", "/system_notifications/unread", (request) => {
		expectRequestTenant(request.url());
		const isOlder = new URL(request.url()).searchParams.get("before_id") === "12";
		if (isOlder) {
			return { body: { data: olderReadAt ? [] : [{ ...notification, id: 11, message: "Предыдущее уведомление" }], unread_count: olderReadAt ? 1 : 2, next_before_id: null } };
		}

		return {
			body: {
				data: hasNotifications ? [notification] : [],
				unread_count: hasNotifications ? (olderReadAt ? 1 : 2) : 0,
				next_before_id: hasNotifications ? 12 : null,
			},
		};
	});
	await visitAuthorized(page, "/", { locale: "ru" });
	await page.getByRole("button", { name: "Уведомления", exact: true }).click();
	await expect(page.getByText("Нет непрочитанных уведомлений")).toBeVisible();
	await expect.poll(() => api.calls("GET", "/system_notifications/unread").length).toBeGreaterThan(1);
	hasNotifications = true;
	broadcast?.();
	const panel = page.getByRole("dialog", { name: "Уведомления" });
	await expect(panel.getByText(notification.message)).toBeVisible();
	await expect(panel.getByText("Предыдущее уведомление")).toBeVisible();
	const markAsRead = panel.getByRole("button", { name: "Отметить как прочитанное" });
	await expect(markAsRead).toHaveCount(2);

	await page.keyboard.press("Escape");
	await expect(panel).toBeHidden();
	const historyRequests = () => api.calls("GET", "/system_notifications/unread").filter((request) => new URL(request.url()).searchParams.has("before_id"));
	const loadedPageCount = historyRequests().length;
	olderReadAt = notification.created_at;
	broadcast?.();

	const bell = page.getByRole("button", { name: "Уведомления (1)", exact: true });
	await expect(bell).toBeVisible();
	expect(historyRequests()).toHaveLength(loadedPageCount);
	await bell.click();
	await expect(panel.getByText("Предыдущее уведомление")).toHaveCount(0);
	await expect(markAsRead).toHaveCount(1);
	expect(historyRequests()).toHaveLength(loadedPageCount + 1);
});

test("opens a request for an employee and shows the comments on a profile photo", async ({ page, api }) => {
	mockDashboard(api);
	const requestNotification = { ...notification, id: 14, kind: "request_status_changed", path: "requests/21", message: "Изменился статус запроса «Сертификат»" };
	const photoNotification = { ...notification, id: 13, kind: "comment_reply", path: "profile_pictures/4", message: "Новый ответ на комментарий от Анны" };
	const notifications = [requestNotification, photoNotification];
	const readIds = new Set<number>();
	for (const row of notifications) {
		api.mock("PATCH", `/system_notifications/${row.id}/read`, (request) => {
			expectRequestTenant(request.url());
			readIds.add(row.id);
			return { body: { data: { ...row, read_at: row.created_at } } };
		});
	}
	api.mock("GET", "/system_notifications/unread", (request) => {
		expectRequestTenant(request.url());
		return {
			body: {
				data: notifications.filter((row) => !readIds.has(row.id)),
				unread_count: notifications.length - readIds.size,
				next_before_id: null,
			},
		};
	});
	api.mock("GET", "/requests/21", (request) => {
		expectRequestTenant(request.url());

		return { body: { data: { id: "21", attributes: { donut_name: "Сертификат", name: "Tony Stark", status: 1, created_at: notification.created_at } } } };
	});
	api.mock("GET", "/profile_pictures/4", (request) => {
		expectRequestTenant(request.url());

		return {
			body: {
				data: {
					image: { url: "data:image/gif;base64,R0lGODlhAQABAAAAACw=", preview: { url: null }, thumb: { url: null } },
					comments: [{ id: 23, user_name: "Анна", content: "Спасибо за фото!" }],
				},
			},
		};
	});
	await visitAuthorized(page, "/", { locale: "ru" });
	const bell = page.getByRole("button", { name: "Уведомления (2)", exact: true });
	await bell.click();
	await page.getByRole("button", { name: /Изменился статус запроса/ }).click();
	const request = page.getByRole("dialog", { name: "Сертификат" });
	await expect(request.getByText("В обработке")).toBeVisible();
	await request.getByRole("button", { name: "Закрыть" }).click();
	await page.getByRole("button", { name: "Уведомления (1)", exact: true }).click();
	await page.getByRole("button", { name: /Новый ответ на комментарий/ }).click();
	await expect(page.getByText("Спасибо за фото!")).toBeVisible();
	await expect.poll(() => api.calls("PATCH", "/system_notifications/13/read").length).toBe(1);
});
