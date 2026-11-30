import { mockDashboard } from "./support/dashboard-page";
import { expect, SESSION_RESPONSE, test, visitAuthorized } from "./support/fixtures";
import type { Page } from "@playwright/test";

test("renders login form fields and submit button", async ({ page }) => {
	await page.goto("/login");
	await expect(page).toHaveURL(/\/login$/);
	for (const selector of ["#email", "#password", '[data-testid="login-language-selector"]', 'button[type="submit"]']) {
		await expect(page.locator(selector)).toBeVisible();
	}
});

test("changes language without updating the profile", async ({ page, api }) => {
	await page.goto("/login");
	await page.getByTestId("login-language-selector").click();
	await page.getByRole("option", { name: "English", exact: true }).click();
	await expect(page.getByText("Sign in", { exact: true }).first()).toBeVisible();
	expect(api.calls("PUT", "/profile")).toHaveLength(0);
});

test("redirects to dashboard after successful login", async ({ page, api }) => {
	mockDashboard(api);
	api.mock("POST", "/authenticate", { body: SESSION_RESPONSE });
	await page.goto("/login");
	await page.locator("#email").fill("test@example.com");
	await page.locator("#password").fill("password123");
	await page.locator('button[type="submit"]').click();
	await expect(page).toHaveURL("/");
	await expect(page.getByTestId("event-feed-header")).toBeVisible();
	const [loginRequest] = api.calls("POST", "/authenticate");
	expect(api.calls("POST", "/authenticate")).toHaveLength(1);
	expect(loginRequest.headers()["x-auth-mode"]).toBe("session");
});

async function seedLegacyLogin(page: Page): Promise<void> {
	await page.addInitScript(() => {
		if (!localStorage.getItem("settings")) localStorage.setItem("settings", JSON.stringify({ auth_token: "old-jwt", locale: "en" }));
	});
}

test("migrates the stored JWT and sends session headers on later writes", async ({ page, api }) => {
	mockDashboard(api);
	let hasSession = false;
	api.mock("GET", "/session", () => (hasSession ? { body: SESSION_RESPONSE } : { status: 401, body: undefined }));
	api.mock("POST", "/session/migrate", () => {
		hasSession = true;
		return { status: 204, body: undefined };
	});
	await seedLegacyLogin(page);
	await page.goto("/");
	await expect(page.getByTestId("event-feed-header")).toBeVisible();

	const [migration] = api.calls("POST", "/session/migrate");
	expect(migration.headers().authorization).toBe("Bearer old-jwt");
	await expect.poll(() => api.calls("POST", "/user_activity/heartbeat").length).toBeGreaterThan(0);
	const [heartbeat] = api.calls("POST", "/user_activity/heartbeat");
	expect(heartbeat.headers().authorization).toBeUndefined();
	expect(heartbeat.headers()["x-csrf-token"]).toBe(SESSION_RESPONSE.data.csrf_token);
});

test("clears the browser login after the server ends the session", async ({ page, api }) => {
	api.mock("DELETE", "/session", { status: 204, body: undefined });
	await visitAuthorized(page, "/logout");
	await page.getByRole("button", { name: /sign out/i }).click();
	await expect(page).toHaveURL("/login");

	const [logout] = api.calls("DELETE", "/session");
	expect(logout.headers()["x-csrf-token"]).toBe(SESSION_RESPONSE.data.csrf_token);
	expect(logout.headers().authorization).toBeUndefined();
});

test("keeps the existing session when migration reports another account", async ({ page, api }) => {
	mockDashboard(api);
	let hasSession = false;
	api.mock("GET", "/session", () => (hasSession ? { body: SESSION_RESPONSE } : { status: 401, body: undefined }));
	api.mock("POST", "/session/migrate", () => {
		hasSession = true;
		return { status: 409, body: undefined };
	});
	await seedLegacyLogin(page);
	await page.goto("/");

	await expect(page.getByText(/sign out and sign in again to switch accounts/i)).toBeVisible();
	await expect(page.getByTestId("event-feed-header")).toBeVisible();
	expect(api.calls("DELETE", "/session")).toHaveLength(0);
});

test("offers a fresh login when the migration window is closed", async ({ page, api }) => {
	api.mock("POST", "/session/migrate", { status: 410, body: undefined });
	await seedLegacyLogin(page);
	await page.goto("/");

	await expect(page).toHaveURL("/login");
	await expect(page.locator("#email")).toBeVisible();
	expect(await page.evaluate(() => JSON.parse(localStorage.getItem("settings") ?? "{}").auth_token)).toBeUndefined();
});
