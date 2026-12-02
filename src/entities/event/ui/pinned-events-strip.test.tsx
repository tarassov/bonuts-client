import { createTheme, ThemeProvider } from "@mui/material/styles";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { PinnedEventsStrip } from "./pinned-events-strip";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import lightTheme from "@/themes/light-theme";
import type { TPost } from "@/types/model/post";

const toggleLike = vi.fn();
const useEventLoader = vi.fn();
const createComment = vi.fn();
const showResponseError = vi.fn();

vi.mock("../model/use-event-logic", () => ({
	useEventLogic: () => ({ toggleLike, createComment }),
}));

vi.mock("../model/use-event-loader", () => ({ useEventLoader: (id: number) => useEventLoader(id) }));

vi.mock("@/shared/ui/notification", () => ({
	useNotification: () => ({ showResponseError }),
}));

vi.mock("react-i18next", () => ({
	useTranslation: () => ({
		i18n: { language: "en" },
		t: (key: string, options?: Record<string, unknown>) => (key === "pinned on" ? `pinned ${String(options?.date ?? "")}` : key),
	}),
}));

const buildPost = (id: number, userName: string, content: string): TPost => ({
	id,
	title: userName,
	content,
	public: true,
	pinned: true,
	commentable: true,
	likeable: true,
	comments: [],
	comments_count: 0,
	likes: [],
	liked: false,
	editable: false,
	date_string_utc: "2026-10-19T08:37:00.000Z",
	profile: {
		id,
		name: userName,
		user_name: userName,
		position: "Team",
		is_online: false,
	},
});

const renderStrip = (posts: Array<TPost>) =>
	render(
		<ThemeProvider theme={createTheme(lightTheme)}>
			<PinnedEventsStrip posts={posts} />
		</ThemeProvider>
	);

describe("PinnedEventsStrip", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});
	it("keeps keyboard focus on the dot used to switch pins", async () => {
		const user = userEvent.setup();
		renderStrip([buildPost(1, "Mister Donut", "Congratulations to the team!"), buildPost(2, "Alex", "Friday party")]);

		expect(screen.getAllByText("Mister Donut")).toHaveLength(1);
		expect(screen.getByText("October 19")).toBeTruthy();
		expect(screen.queryByTestId("pinned-events-panel")).toBeNull();

		fireEvent.click(screen.getByTestId("pinned-events-strip-body"));

		expect(screen.getByTestId("pinned-events-panel")).toBeTruthy();
		expect(screen.getByText(/pinned October 19/)).toBeTruthy();

		const secondDot = screen.getAllByTestId("pinned-events-dot")[1];
		secondDot.focus();
		await user.keyboard("{Enter}");

		expect(document.activeElement).toBe(secondDot);
		expect(screen.getAllByText("Alex").length).toBeGreaterThan(0);
		expect(screen.queryByText("Mister Donut")).toBeNull();
	});

	it("returns focus to the list button when a keyboard selection closes the list", async () => {
		const user = userEvent.setup();
		renderStrip([buildPost(1, "Mister Donut", "First post"), buildPost(2, "Alex", "Second post")]);
		fireEvent.click(screen.getByTestId("pinned-events-strip-body"));
		const listButton = screen.getByRole("button", { name: /all pinned/i });
		await user.click(listButton);
		const secondRow = screen.getByRole("button", { name: /Alex.*Second post/ });
		secondRow.focus();
		await user.keyboard("{Enter}");

		expect(screen.queryByTestId("pinned-events-list")).toBeNull();
		expect(screen.getByText("Second post")).toBeTruthy();
		expect(document.activeElement).toBe(listButton);
	});

	it("expands the full text directly in the panel", () => {
		renderStrip([buildPost(1, "Mister Donut", "Congratulations to the team!")]);

		expect(screen.queryByTestId("pinned-events-panel")).toBeNull();

		fireEvent.click(screen.getByTestId("pinned-events-strip-body"));

		expect(screen.getByTestId("pinned-events-panel")).toBeTruthy();

		expect(screen.getByText("Congratulations to the team!")).toBeTruthy();
		expect(screen.queryByRole("button", { name: /open post/i })).toBeNull();
	});
	it("likes the selected pin and opens its comments without finding it in the feed", async () => {
		const first = buildPost(1, "Mister Donut", "First");
		const second = { ...buildPost(2, "Alex", "Second"), liked: true, likes: [{}], comments_count: 3 };
		useEventLoader.mockReturnValue({ post: { ...second, comments: [{ id: 1, user_name: "Olga", content: "Great work!" }] } });
		renderStrip([first, second]);
		fireEvent.click(screen.getByTestId("pinned-events-strip-body"));
		fireEvent.click(screen.getAllByTestId("pinned-events-dot")[1]);

		const likeButton = screen.getByRole("button", { name: "add to favorites" });
		expect(likeButton.getAttribute("aria-pressed")).toBe("true");
		expect(likeButton.textContent).toBe("1");
		fireEvent.click(likeButton);
		await waitFor(() => expect(toggleLike).toHaveBeenCalledWith(second));

		const commentButton = screen.getByRole("button", { name: "comment" });
		expect(commentButton.textContent).toBe("3");
		expect(commentButton.getAttribute("aria-expanded")).toBe("false");
		expect(useEventLoader).not.toHaveBeenCalled();

		fireEvent.click(commentButton);
		expect(commentButton.getAttribute("aria-expanded")).toBe("true");
		expect(useEventLoader).toHaveBeenCalledWith(second.id);
		expect(screen.getByText("Great work!")).toBeTruthy();
		expect(screen.getByRole("textbox", { name: "write a comment" })).toBeTruthy();

		fireEvent.click(commentButton);
		expect(commentButton.getAttribute("aria-expanded")).toBe("false");
		expect(screen.queryByText("Great work!")).toBeNull();

		fireEvent.click(commentButton);
		fireEvent.click(screen.getAllByTestId("pinned-events-dot")[0]);
		expect(screen.getByRole("button", { name: "comment" }).getAttribute("aria-expanded")).toBe("false");
		expect(screen.queryByText("Great work!")).toBeNull();
	});

	it("hides actions when the post cannot be liked or commented on", () => {
		renderStrip([{ ...buildPost(1, "Alex", "Read only"), likeable: false, commentable: false }]);
		fireEvent.click(screen.getByTestId("pinned-events-strip-body"));
		expect(screen.queryByRole("button", { name: "add to favorites" })).toBeNull();
		expect(screen.queryByRole("button", { name: "comment" })).toBeNull();
	});

	it("reports a failed like", async () => {
		const error = new Error("Failed");
		toggleLike.mockRejectedValueOnce(error);
		renderStrip([buildPost(1, "Alex", "Hello")]);
		fireEvent.click(screen.getByTestId("pinned-events-strip-body"));
		fireEvent.click(screen.getByRole("button", { name: "add to favorites" }));
		await waitFor(() => expect(showResponseError).toHaveBeenCalledWith(error));
	});
});
