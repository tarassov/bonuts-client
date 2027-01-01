import { expect, test, viewports, visitAuthorized } from "./support/fixtures";

const email = `${"long-address".repeat(5)}@example.com`;

for (const viewport of viewports) {
	test.describe(viewport.name, () => {
		test.use({ viewport });

		test("keeps the confirmation action visible and disables it while submitting", async ({ api, page }) => {
			const lookup = Promise.withResolvers<void>();
			const submission = Promise.withResolvers<void>();
			api.mock("GET", "/confirm_email", async () => {
				await lookup.promise;
				return { body: { data: { attributes: { email } } } };
			});
			api.mock("POST", "/confirm_email", async () => {
				await submission.promise;
				return { status: 422, body: { message: "Confirmation failed. Please try again." } };
			});

			try {
				await visitAuthorized(page, "/confirm_email/valid-token", { tenant: undefined });
				await expect(page.getByRole("progressbar", { name: "Loading…" })).toBeVisible();
				await expect(page.getByRole("heading", { name: "This link is invalid" })).toHaveCount(0);
				lookup.resolve();

				const address = page.getByText(email, { exact: true });
				await expect(address).toBeInViewport({ ratio: 1 });
				await expect(page.getByRole("heading", { name: "Confirm email" })).toBeVisible();
				const confirm = page.getByRole("button", { name: "Confirm email" });
				await expect(confirm).toBeInViewport({ ratio: 1 });
				await confirm.click();
				await expect(confirm).toBeDisabled();
				await expect.poll(() => api.calls("POST", "/confirm_email").length).toBe(1);
				expect(api.calls("POST", "/confirm_email")[0].postDataJSON()).toEqual({ token: "valid-token" });
				submission.resolve();

				await expect(page.getByRole("alert")).toHaveText("Confirmation failed. Please try again.");
				await expect(confirm).toBeEnabled();
			} finally {
				lookup.resolve();
				submission.resolve();
			}
		});

		test("explains an invalid link and takes the visitor to sign in", async ({ api, page }) => {
			api.mock("GET", "/confirm_email", { status: 404, body: { error: true } });
			await visitAuthorized(page, "/confirm_email/invalid-token", { tenant: undefined });

			await expect(page.getByRole("heading", { name: "This link is invalid" })).toBeVisible();
			await expect(page.getByRole("button", { name: "Confirm email" })).toHaveCount(0);
			await page.getByRole("button", { name: "Sign in" }).click();
			await expect(page).toHaveURL("/login");
			await expect(page.locator("#email")).toBeVisible();
		});
	});
}
