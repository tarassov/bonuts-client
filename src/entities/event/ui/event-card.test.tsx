import { createTheme, ThemeProvider } from "@mui/material/styles";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { EventCard } from "./event-card";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import lightTheme from "@/themes/light-theme";
import { DealType } from "@/types/model/deal-type";
import type { TPost } from "@/types/model/post";

const showEmployeeModal = vi.fn();
const showDetailedPost = vi.fn();
const toggleLike = vi.fn();
const createComment = vi.fn();
const useEventLoader = vi.fn();
const showResponseError = vi.fn();

vi.mock("@/entities/profile", () => ({ useEmployeeUi: () => ({ showEmployeeModal }) }));
vi.mock("../model/use-event-loader", () => ({ useEventLoader: () => useEventLoader() }));
vi.mock("../model/use-event-ui", () => ({ useEventUi: () => ({ showDetailedPost }) }));
vi.mock("../model/use-event-logic", () => ({ useEventLogic: () => ({ toggleLike, createComment }) }));
vi.mock("@/shared/ui/notification", () => ({ useNotification: () => ({ showResponseError }) }));
vi.mock("react-i18next", () => ({ useTranslation: () => ({ i18n: { language: "en" }, t: (key: string) => key }) }));

const post: TPost = {
	id: 1,
	title: "Maria",
	content: "Thank you for helping!",
	public: true,
	profile: { id: 1, user_name: "Maria", position: "Support" },
	operation: {
		id: 2,
		deal_type: DealType.Share,
		to_profile: { id: 2, name: "Alex", position: "Engineer" },
		amount: 5,
		direction: 1,
		created_at: "2026-11-13T09:00:00Z",
		created_at_utc: "2026-11-13T09:00:00Z",
	},
	likes: [],
	liked: false,
	likeable: true,
	commentable: true,
	comments: [],
	date_string_utc: "2026-11-13T09:00:00Z",
};

function renderCard(overrides: Partial<TPost> = {}, preventNewModal = false, hasInlineComments = false) {
	return render(
		<ThemeProvider theme={createTheme(lightTheme)}>
			<EventCard post={{ ...post, ...overrides }} preventNewModal={preventNewModal} hasInlineComments={hasInlineComments} />
		</ThemeProvider>
	);
}

describe("EventCard", () => {
	beforeEach(() => vi.clearAllMocks());

	it("keeps ordinary post headers clickable by mouse and keyboard", () => {
		renderCard({ operation: undefined, pinned: true });
		const header = screen.getByRole("button", { name: /Maria/ });
		fireEvent.click(header);
		fireEvent.keyDown(header, { key: "Enter" });
		fireEvent.keyDown(header, { key: " " });
		expect(showEmployeeModal.mock.calls).toEqual([[1], [1], [1]]);
		expect(screen.getByTestId("event-card-pinned-badge")).toBeTruthy();
	});

	it("opens each recognition participant independently and keeps the real amount", () => {
		renderCard({ pinned: true });
		fireEvent.click(screen.getByRole("button", { name: /Maria/ }));
		fireEvent.click(screen.getByRole("button", { name: /Alex/ }));
		expect(showEmployeeModal.mock.calls).toEqual([[1], [2]]);
		expect(screen.getByTestId("event-recognition-header").textContent).toContain("+5");
		expect(screen.getByTestId("event-card-pinned-badge")).toBeTruthy();
		expect(screen.getByText(post.content!)).toBeTruthy();
	});

	it("keeps like state, error handling and opening comments", async () => {
		const error = new Error("offline");
		toggleLike.mockRejectedValueOnce(error);
		renderCard({ liked: true });
		const like = screen.getByRole("button", { name: "add to favorites" });
		expect(like.getAttribute("aria-pressed")).toBe("true");
		fireEvent.click(like);
		await waitFor(() => expect(showResponseError).toHaveBeenCalledWith(error));
		fireEvent.click(screen.getByRole("button", { name: "comment" }));
		expect(showDetailedPost).toHaveBeenCalledOnce();
	});

	it("opens a single reply inline only when requested and lets the user send a comment", async () => {
		useEventLoader.mockReturnValue({
			post: { ...post, comments: [{ id: 2, user_name: "Olga", content: "The demo went well" }] },
		});
		createComment.mockResolvedValue(undefined);
		renderCard({}, false, true);

		const commentsButton = screen.getByRole("button", { name: "comment" });
		expect(commentsButton.getAttribute("aria-expanded")).toBe("false");
		expect(useEventLoader).not.toHaveBeenCalled();
		fireEvent.click(commentsButton);

		expect(commentsButton.getAttribute("aria-expanded")).toBe("true");
		expect(screen.getByText("The demo went well")).toBeTruthy();
		expect(screen.queryByRole("button", { name: "show all comments" })).toBeNull();
		const input = screen.getByRole("textbox", { name: "write a comment" });
		fireEvent.click(screen.getByRole("button", { name: "choose emoji" }));
		fireEvent.click(screen.getByRole("button", { name: "🚀" }));
		expect(input.querySelector("img")).toBeTruthy();
		fireEvent.click(screen.getByRole("button", { name: "send" }));
		await waitFor(() => expect(createComment).toHaveBeenCalledWith(expect.objectContaining({ id: 1 }), ":bonuts_rocket:"));
		await waitFor(() => expect(screen.getByRole("textbox", { name: "write a comment" }).querySelector("img")).toBeNull());

		fireEvent.click(commentsButton);
		expect(screen.queryByText("The demo went well")).toBeNull();
		expect(showDetailedPost).not.toHaveBeenCalled();
	});

	it("shows native emoji and Bonuts art at the same size in a reply", () => {
		const content = "Thanks 1! 🎉👩🏽‍💻🇰🇿1️⃣ :bonuts_rocket: :bonuts_hero: :bonuts_well_made: :bonuts_respect: :bonuts_unknown:";
		useEventLoader.mockReturnValue({
			post: { ...post, comments: [{ id: 2, user_name: "Olga", content }] },
		});
		renderCard({}, false, true);
		fireEvent.click(screen.getByRole("button", { name: "comment" }));

		for (const symbol of ["🎉", "👩🏽‍💻", "🇰🇿", "1️⃣"]) {
			const style = getComputedStyle(screen.getByText(symbol));
			expect([style.width, style.height]).toEqual(["36px", "36px"]);
		}
		for (const symbol of ["🚀", "🦸", "well made", "respect"]) {
			const style = getComputedStyle(screen.getByRole("img", { name: symbol }));
			expect([style.width, style.height]).toEqual(["36px", "36px"]);
		}
		expect(screen.getByText(/Thanks 1!/).textContent).toContain(":bonuts_unknown:");

		fireEvent.click(screen.getByRole("button", { name: "choose emoji" }));
		fireEvent.click(screen.getByRole("button", { name: "well made" }));
		expect(screen.getByRole("textbox", { name: "write a comment" }).querySelector('img[alt="well made"]')).toBeTruthy();
	});

	it("keeps explicit text presentation in the comment text", () => {
		const text = "Text: \u231A\uFE0E \u2600\uFE0E \u00A9";
		const emoji = "\u231A\uFE0F";
		useEventLoader.mockReturnValue({
			post: { ...post, comments: [{ id: 2, user_name: "Olga", content: `${text} ${emoji}` }] },
		});
		renderCard({}, false, true);
		fireEvent.click(screen.getByRole("button", { name: "comment" }));

		const emojiElement = screen.getByText(emoji);
		expect(emojiElement.previousSibling?.nodeType).toBe(Node.TEXT_NODE);
		expect(emojiElement.previousSibling?.textContent).toBe(`${text} `);
		expect(getComputedStyle(emojiElement).width).toBe("36px");
	});

	it("reveals all older replies inline", () => {
		useEventLoader.mockReturnValue({
			post: { ...post, comments: [4, 3, 2, 1].map((id) => ({ id, user_name: "Olga", content: `Reply ${id}` })) },
		});
		renderCard({ comments_count: 4 }, false, true);

		fireEvent.click(screen.getByRole("button", { name: "comment" }));
		expect(screen.getAllByRole("listitem").map((item) => item.textContent?.match(/Reply \d/)?.[0])).toEqual(["Reply 2", "Reply 3", "Reply 4"]);
		fireEvent.click(screen.getByRole("button", { name: "show all comments" }));
		expect(screen.getByText("Reply 1")).toBeTruthy();
		expect(showDetailedPost).not.toHaveBeenCalled();
		expect(screen.queryByRole("button", { name: "show all comments" })).toBeNull();
	});

	it("does not open another modal from the detailed card", () => {
		renderCard({}, true);
		fireEvent.click(screen.getByRole("button", { name: "comment" }));
		expect(showDetailedPost).not.toHaveBeenCalled();
	});

	it("keeps private notifications without recognition participants or social actions", () => {
		renderCard({ public: false });
		expect(screen.queryByTestId("event-recognition-header")).toBeNull();
		expect(screen.queryByRole("button", { name: "comment" })).toBeNull();
		expect(screen.queryByRole("button", { name: "add to favorites" })).toBeNull();
		expect(screen.getByTestId("event-card-notification")).toBeTruthy();
	});
});
