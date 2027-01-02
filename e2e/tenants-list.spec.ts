import { DASHBOARD_DISTRIB_ACCOUNT_RESPONSE, DASHBOARD_PROFILE_RESPONSE, DASHBOARD_TENANTS_RESPONSE } from "./support/dashboard-page";
import { expect, SESSION_RESPONSE, test, viewports, visitAuthorized } from "./support/fixtures";
import { WELCOME_INVITATIONS_RESPONSE } from "./support/welcome-invitation-accept-data";

const current = DASHBOARD_TENANTS_RESPONSE.data[0].attributes;
const other = { ...current, id: 2, name: "launch", caption: "Launch Team" };
const open = { ...current, id: 3, name: "community", caption: "Community" };

for (const viewport of viewports) {
	test.describe(viewport.name, () => {
		test.use({ viewport });

		test("puts my teams first and keeps team actions visible", async ({ api, page }) => {
			api.mock("GET", "/session", {
				body: {
					data: {
						...SESSION_RESPONSE.data,
						tenants: [
							{ id: 1, name: "test-tenant" },
							{ id: 2, name: "launch" },
						],
					},
				},
			});
			api.mock("GET", "/tenants", { body: { data: [current, other] } });
			api.mock("GET", "/tenants/accessible", { body: { data: [open] } });
			api.mock("GET", "/invitations/my", { body: WELCOME_INVITATIONS_RESPONSE });
			let releaseProfile: (() => void) | undefined;
			const waitForProfile = new Promise<void>((resolve) => {
				releaseProfile = resolve;
			});
			api.mock("GET", "/profile", async (request) => {
				if (new URL(request.url()).searchParams.get("tenant") !== "launch") {
					return { body: DASHBOARD_PROFILE_RESPONSE };
				}

				await waitForProfile;
				const { data } = DASHBOARD_PROFILE_RESPONSE;
				return {
					body: {
						data: {
							...data,
							attributes: { ...data.attributes, tenant: "launch", distrib_account: { id: 20, tenant_id: 2, profile_id: 1 } },
						},
					},
				};
			});
			api.mock("GET", "/accounts/10", (request) =>
				new URL(request.url()).searchParams.get("tenant") === "test-tenant" ? { body: DASHBOARD_DISTRIB_ACCOUNT_RESPONSE } : { body: { error: "account not found" }, status: 404 }
			);
			api.mock("GET", "/accounts/20", { body: DASHBOARD_DISTRIB_ACCOUNT_RESPONSE });
			await visitAuthorized(page, "/tenants_list");

			await expect(page.getByRole("heading", { name: "Choose a team" })).toBeVisible();
			await expect(page.getByRole("heading", { level: 2 })).toHaveText(["My teams", "Invitations", "Teams you can join"]);
			await expect(page.getByText("Current team", { exact: true })).toBeVisible();

			const switchTeam = page.getByRole("button", { name: "Launch Team" });
			await switchTeam.focus();
			await expect(switchTeam).toBeFocused();
			for (const name of ["Accept", "Decline", "Join"]) {
				await expect(page.getByRole("button", { name, exact: true })).toBeInViewport();
			}

			const currentRow = await page.getByText("Test Tenant", { exact: true }).locator("..").boundingBox();
			const nextRow = await switchTeam.boundingBox();
			expect(currentRow).not.toBeNull();
			expect(nextRow).not.toBeNull();
			expect(nextRow?.x).toBe(currentRow?.x);
			expect(nextRow?.y).toBeGreaterThan(currentRow?.y ?? 0);

			await expect.poll(() => api.calls("GET", "/accounts/10").length).toBeGreaterThan(0);
			try {
				await switchTeam.press("Enter");
				await expect.poll(() => api.calls("GET", "/profile").some((request) => new URL(request.url()).searchParams.get("tenant") === "launch")).toBe(true);
				await expect(page.getByText("Tony Stark", { exact: true })).toHaveCount(0);
			} finally {
				releaseProfile?.();
			}
			await expect.poll(() => api.calls("GET", "/accounts/20").some((request) => new URL(request.url()).searchParams.get("tenant") === "launch")).toBe(true);
			expect(api.calls("GET", "/accounts/10").every((request) => new URL(request.url()).searchParams.get("tenant") === "test-tenant")).toBe(true);
		});
	});
}
