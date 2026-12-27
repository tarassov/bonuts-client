import { mockDashboard } from "./support/dashboard-page";
import { expect, SESSION_RESPONSE, test, viewports, visitAuthorized } from "./support/fixtures";
import { WELCOME_INVITATIONS_RESPONSE } from "./support/welcome-invitation-accept-data";

for (const viewport of viewports) {
	test.describe(viewport.name, () => {
		test.use({ viewport });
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
			await expect(card).toBeVisible();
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
			await expect(page.getByRole("alert")).toBeVisible();
			expect(api.calls("GET", "/invitations/my")).toHaveLength(0);
		});
	});
}
