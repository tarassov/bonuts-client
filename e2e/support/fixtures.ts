import { ApiMock } from "./api-mock";
import { DASHBOARD_TENANTS_RESPONSE } from "./dashboard-page";
import { PROFILE_RESPONSE } from "./fixtures/profile-response";
import { TENANT_RESPONSE } from "./fixtures/tenant-response";
import type { Page } from "@playwright/test";
import { test as base, expect } from "@playwright/test";

export const SESSION_RESPONSE = {
	data: { user_id: 1, email: "test@example.com", csrf_token: "test-csrf-token", tenants: [{ id: 1, name: "test-tenant" }] },
};

type TFixtures = { api: ApiMock };
export const test = base.extend<TFixtures>({
	api: [
		async ({ context }, use, testInfo) => {
			await context.routeWebSocket(/\/cable(?:\?.*)?$/, () => {
				// Keep the socket local. Page-level routes can supply notification events.
			});
			const api = new ApiMock(context, (message) => base.abort(message));
			await api.install();
			api.mock("GET", "/session", async (request) => {
				const cookies = (await request.headerValue("cookie"))?.split("; ") ?? [];
				if (cookies.includes("e2e_session=member")) return { body: SESSION_RESPONSE };
				if (cookies.includes("e2e_session=tenantless")) return { body: { data: { ...SESSION_RESPONSE.data, tenants: [] } } };

				return { status: 401, body: undefined };
			});
			api.mock("GET", "/system_notifications/unread", { body: { data: [], unread_count: 0, next_before_id: null } });
			api.mock("GET", "/profile", { body: PROFILE_RESPONSE });
			api.mock("GET", "/tenants", { body: DASHBOARD_TENANTS_RESPONSE });
			api.mock("GET", "/tenant/current", { body: TENANT_RESPONSE });
			api.mock("POST", "/user_activity/heartbeat", { body: {} });
			await use(api);
			if (testInfo.status === "passed") {
				expect(api.unexpected, "All API requests must have explicit mocks").toEqual([]);
			}
		},
		{ auto: true },
	],
});
export { expect };

export async function visitAuthorized(page: Page, path: string, settings: Record<string, unknown> = {}, theme = "light"): Promise<void> {
	await page.addInitScript(
		({ settings, theme }) => {
			if (!sessionStorage.getItem("e2e-initialized")) {
				localStorage.setItem("settings", JSON.stringify(settings));
				localStorage.setItem("theme", theme);
				if (settings.tenant !== undefined) {
					document.cookie = `e2e_session=${settings.tenant ? "member" : "tenantless"}; path=/`;
				}
				sessionStorage.setItem("e2e-initialized", "true");
			}
		},
		{ settings: { tenant: "test-tenant", locale: "en", ...settings }, theme }
	);
	await page.goto(path);
}

export const viewports = [
	{ name: "desktop", width: 1280, height: 720 },
	{ name: "mobile", width: 375, height: 812 },
];
