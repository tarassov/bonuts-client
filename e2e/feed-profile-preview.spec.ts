import { DASHBOARD_EVENTS_RESPONSE, mockDashboard } from "./support/dashboard-page";
import { expect, test, visitAuthorized } from "./support/fixtures";
import { PROFILE_RESPONSE } from "./support/fixtures/profile-response";

const profiles = [
	{ id: 17, name: "Анна Орлова" },
	{ id: 23, name: "Иван Волков" },
];
const [anna, ivan] = profiles;
const event = DASHBOARD_EVENTS_RESPONSE.data[0];
const feed = profiles.map(({ id, name }, index) => ({
	...event,
	id: String(101 + index),
	attributes: { ...event.attributes, id: 101 + index, profile_id: id, user_name: name, public: true, content: `Спасибо за помощь, ${name}!` },
}));

const profileResponse = ({ id, name }: (typeof profiles)[number], bot = false) => ({
	data: { ...PROFILE_RESPONSE.data, id: String(id), attributes: { ...PROFILE_RESPONSE.data.attributes, id, name, bot } },
});

test.beforeEach(({ api }) => {
	mockDashboard(api);
	api.mock("GET", "/events", { body: { data: feed }, headers: { "Per-Page": "2", Total: "2" } });
});

test("reports a profile loading error and opens the profile on retry", async ({ page, api }) => {
	api.mock("GET", "/profiles/17", { status: 500, body: {} });
	await visitAuthorized(page, "/", { locale: "ru" });
	const author = page.getByRole("button", { name: /Анна Орлова/ });
	const dialog = page.getByRole("dialog");

	await author.click();
	await expect(page.getByText("Data fetching error", { exact: true })).toBeVisible();
	await expect(dialog).toHaveCount(0);

	api.mock("GET", "/profiles/17", { body: profileResponse(anna) });
	await author.click();
	await expect(dialog.getByText(anna.name, { exact: true })).toBeVisible();
	expect(api.calls("GET", "/profiles/17")).toHaveLength(2);
});

test("opens only the latest selected profile when the earlier response arrives late", async ({ page, api }) => {
	const firstResponse = Promise.withResolvers<void>();
	api.mock("GET", "/profiles/17", async () => {
		await firstResponse.promise;
		return { body: profileResponse(anna) };
	});
	api.mock("GET", "/profiles/23", { body: profileResponse(ivan) });

	try {
		await visitAuthorized(page, "/", { locale: "ru" });
		const authors = page.getByTestId("event-card-public").getByRole("button", { name: /Анна Орлова|Иван Волков/ });
		await expect(authors).toHaveCount(2);
		// Send both clicks in one browser task so the overlay cannot intercept the second.
		await authors.evaluateAll((buttons) => {
			for (const button of buttons) (button as HTMLElement).click();
		});
		await expect.poll(() => api.calls("GET", "/profiles/17").length).toBe(1);

		const dialog = page.getByRole("dialog");
		await expect(dialog.getByText(ivan.name, { exact: true })).toBeVisible();
		const response = page.waitForResponse((response) => new URL(response.url()).pathname === "/api/v1/profiles/17");
		firstResponse.resolve();
		await (await response).finished();

		await page.keyboard.press("Escape");
		await expect(dialog).toHaveCount(0);
	} finally {
		firstResponse.resolve();
	}
});

test("keeps the profile preview closed for a bot author", async ({ page, api }) => {
	api.mock("GET", "/profiles/17", { body: profileResponse(anna, true) });
	await visitAuthorized(page, "/", { locale: "ru" });

	const response = page.waitForResponse((response) => new URL(response.url()).pathname === "/api/v1/profiles/17");
	await page.getByRole("button", { name: /Анна Орлова/ }).click();
	await (await response).finished();
	await page.getByRole("button", { name: /Иван Волков/ }).focus();
	await expect(page.getByRole("button", { name: /Иван Волков/ })).toBeFocused();
	await expect(page.getByRole("dialog")).toHaveCount(0);
});
