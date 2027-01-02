import { DASHBOARD_PROFILE_RESPONSE, mockDashboard } from "./support/dashboard-page";
import { expect, SESSION_RESPONSE, test, viewports, visitAuthorized } from "./support/fixtures";
import { PROFILE_RESPONSE } from "./support/fixtures/profile-response";
import { CIRCLES_RESPONSE, PROFILE_PICTURES_RESPONSE } from "./support/profile-page-data";
import { WELCOME_INVITATIONS_RESPONSE } from "./support/welcome-invitation-accept-data";
import type { Locator } from "@playwright/test";

async function expectHorizontallyCentered(locator: Locator, viewportWidth: number) {
	await expect(locator).toBeVisible();
	const box = (await locator.boundingBox())!;
	expect(box.x).toBeGreaterThanOrEqual(0);
	expect(box.x + box.width).toBeLessThanOrEqual(viewportWidth);
	expect(Math.abs(box.x + box.width / 2 - viewportWidth / 2)).toBeLessThan(3);
}

for (const viewport of viewports) {
	test.describe(viewport.name, () => {
		test.use({ viewport });
		test.beforeEach(({ api }) => {
			api.mock("GET", "/invitations/activation", { body: { data: { can_activate: false } } });
		});

		test("centers the loading indicator while checking the invitation", async ({ page, api }) => {
			const activation = Promise.withResolvers<void>();
			api.mock("GET", "/invitations/activation", async () => {
				await activation.promise;
				return { body: { data: { can_activate: false } } };
			});
			try {
				await page.goto("/invite/loading");
				const indicator = page.getByRole("main").getByRole("progressbar");
				await expectHorizontallyCentered(indicator, viewport.width);
				const box = (await indicator.boundingBox())!;
				expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThan(3);
			} finally {
				activation.resolve();
			}
			await expect(page.getByTestId("login-card")).toBeVisible();
		});

		for (const { label, path } of [
			{ label: "invitation sign-in", path: "/invite/short-window" },
			{ label: "regular sign-in", path: "/login" },
		]) {
			test(`keeps ${label} centered and scrollable in a short window`, async ({ page }) => {
				await page.setViewportSize({ width: viewport.width, height: 520 });
				await page.goto(path);
				const card = page.getByTestId("login-card");
				await expectHorizontallyCentered(card, viewport.width);
				const language = page.getByTestId("login-language-selector");
				await language.scrollIntoViewIfNeeded();
				await expect(language).toBeInViewport({ ratio: 0.99 });
				const languageBox = (await language.boundingBox())!;
				expect((await card.boundingBox())!.y).toBeGreaterThanOrEqual(languageBox.y + languageBox.height);

				for (const control of [page.locator("#email"), page.locator("#password"), card.locator('button[type="submit"]'), card.getByRole("button").last()]) {
					await control.scrollIntoViewIfNeeded();
					await expect(control).toBeInViewport({ ratio: 0.99 });
				}
			});
		}

		test("offers optional verification from the profile", async ({ page, api }) => {
			api.mock("GET", "/profile", { body: { ...PROFILE_RESPONSE, included: [{ attributes: { id: 1, email: "test@example.com", email_confirmed: false } }] } });
			api.mock("GET", "/circles", { body: CIRCLES_RESPONSE });
			api.mock("GET", "/profiles/1/profile_pictures", { body: PROFILE_PICTURES_RESPONSE });
			api.mock("POST", "/send_confirm_email", { body: { data: [] } });
			await visitAuthorized(page, "/my");
			await page.getByRole("button", { name: /Send confirmation email/i }).click();
			await expect(page.getByText(/Email sent to test@example.com/)).toBeVisible();
			expect(api.calls("POST", "/send_confirm_email")[0].postDataJSON()).toEqual({ email: "test@example.com" });
		});

		test("confirms email in the signed-in browser", async ({ page, api }) => {
			mockDashboard(api);
			let isEmailConfirmed = false;
			api.mock("GET", "/profile", () => ({
				body: {
					...DASHBOARD_PROFILE_RESPONSE,
					included: [{ attributes: { id: SESSION_RESPONSE.data.user_id, email: SESSION_RESPONSE.data.email, email_confirmed: isEmailConfirmed } }],
				},
			}));
			api.mock("GET", "/circles", { body: CIRCLES_RESPONSE });
			api.mock("GET", "/profiles/1/profile_pictures", { body: PROFILE_PICTURES_RESPONSE });
			api.mock("GET", "/confirm_email", { body: { data: { attributes: { email: SESSION_RESPONSE.data.email } } } });
			api.mock("POST", "/confirm_email", () => {
				isEmailConfirmed = true;
				return { body: SESSION_RESPONSE };
			});
			await visitAuthorized(page, "/confirm_email/verify-member");
			await expect.poll(() => api.calls("GET", "/profile").length).toBe(1);
			const confirm = page.getByRole("button", { name: "Confirm email", exact: true });
			await expectHorizontallyCentered(confirm, viewport.width);
			await confirm.click();
			await expect(page).toHaveURL("/");
			const [confirmation] = api.calls("POST", "/confirm_email");
			expect(confirmation.headers()["x-csrf-token"]).toBe(SESSION_RESPONSE.data.csrf_token);
			expect(confirmation.postDataJSON()).toEqual({ token: "verify-member" });

			await page
				.getByRole("banner")
				.getByRole("button", { name: /^profile$/i })
				.click();
			await page
				.getByRole("menu")
				.getByRole("button", { name: /^profile$/i })
				.click();
			await expect(page).toHaveURL("/my");
			await expect(page.getByRole("tab", { name: /^profile$/i })).toBeVisible();
			await expect(page.getByRole("button", { name: /Send confirmation email/i })).toHaveCount(0);
			expect(api.calls("GET", "/session")).toHaveLength(1);
		});

		test("sets a first password and joins without email or a second login", async ({ page, api }) => {
			mockDashboard(api);
			api.mock("GET", "/invitations/activation", { body: { data: { can_activate: true } } });
			api.mock("POST", "/invitations/activation", { body: SESSION_RESPONSE });
			await page.goto("/invite/first-link");
			await expectHorizontallyCentered(page.locator("form"), viewport.width);
			await page.locator('[name="password"]').fill("first-password");
			await page.locator('[name="passwordRepeat"]').fill("other-password");
			const submit = page.getByRole("button", { name: "Установить пароль и вступить" });
			await submit.click();
			expect(api.calls("POST", "/invitations/activation")).toHaveLength(0);
			await page.locator('[name="passwordRepeat"]').fill("first-password");
			await submit.click();
			await expect(page).toHaveURL("/");
			await expect(page.getByTestId("event-feed-header")).toBeVisible();
			expect(api.calls("POST", "/invitations/activation").map((request) => request.postDataJSON())).toEqual([{ token: "first-link", password: "first-password" }]);
			expect(api.calls("PUT", "/users/password")).toHaveLength(0);
		});
		test("opens the invitation after login and waits for explicit acceptance", async ({ page, api }) => {
			mockDashboard(api);
			api.mock("POST", "/authenticate", { body: SESSION_RESPONSE });
			api.mock("GET", "/invitations/resolve", { body: { data: { id: 17 } } });
			api.mock("GET", "/invitations/my", { body: WELCOME_INVITATIONS_RESPONSE });
			api.mock("POST", "/invitations/17/accept", { body: {} });
			await page.goto("/invite/signed-link");
			await page.locator("#email").fill("tony.stark@example.com");
			await page.locator("#password").fill("password123");
			await page.locator('button[type="submit"]').click();
			const card = page.getByRole("article").filter({ hasText: "Avengers" });
			await expectHorizontallyCentered(card, viewport.width);
			expect(api.calls("POST", "/invitations/17/accept")).toHaveLength(0);
			expect(new URL(api.calls("GET", "/invitations/resolve")[0].url()).searchParams.get("token")).toBe("signed-link");
			await card.getByRole("button").last().click();
			await expect(page).toHaveURL("/");
			expect(api.calls("POST", "/invitations/17/accept")).toHaveLength(1);
		});

		test("offers email setup without using the invitation as a password token", async ({ page, api }) => {
			await page.goto("/invite/signed-link");
			await page.getByRole("button", { name: /Впервые в Bonuts/ }).click();
			await expect(page).toHaveURL("/recover_password");
			expect(api.calls("GET", "/users/recover")).toHaveLength(0);
		});

		test("switches accounts and rechecks the same invitation without accepting it", async ({ page, api }) => {
			let switched = false;
			api.mock("GET", "/invitations/resolve", () => (switched ? { body: { data: { id: 17 } } } : { status: 404, body: { error: ["Unavailable"] } }));
			api.mock("DELETE", "/session", { status: 204, body: undefined });
			api.mock("POST", "/authenticate", () => {
				switched = true;
				return { body: { data: { ...SESSION_RESPONSE.data, user_id: 2, email: "tony.stark@example.com", tenants: [] } } };
			});
			api.mock("GET", "/invitations/my", { body: WELCOME_INVITATIONS_RESPONSE });
			await visitAuthorized(page, "/invite/same-link", { tenant: "" });
			await expect(page.getByText(/test@example.com/)).toBeVisible();
			await page.getByRole("button", { name: /Sign in with another account/i }).click();
			await page.locator("#email").fill("tony.stark@example.com");
			expect(api.calls("DELETE", "/session")).toHaveLength(1);
			await page.locator("#password").fill("password123");
			await page.locator('button[type="submit"]').click();
			await expect(page.getByRole("article").filter({ hasText: "Avengers" })).toBeVisible();
			await expect(page).toHaveURL("/invite/same-link");
			expect(api.calls("GET", "/invitations/resolve").map((req) => new URL(req.url()).searchParams.get("token"))).toEqual(["same-link", "same-link"]);
			expect(api.calls("POST", "/invitations/17/accept")).toHaveLength(0);
		});

		test("does not display other invitations for a revoked link", async ({ page, api }) => {
			api.mock("GET", "/invitations/resolve", { status: 404, body: { error: ["Unavailable"] } });
			await visitAuthorized(page, "/invite/revoked", { tenant: "" });
			await expectHorizontallyCentered(page.getByRole("alert"), viewport.width);
			expect(api.calls("GET", "/invitations/my")).toHaveLength(0);
		});
	});
}
