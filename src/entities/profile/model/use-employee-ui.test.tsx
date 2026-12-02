import type { PropsWithChildren } from "react";
import { Provider } from "react-redux";

import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { useEmployeeUi } from "./use-employee-ui";
import { act, renderHook } from "@testing-library/react";
import { bonutsApi } from "@/services/api/bonuts-api";
import { createStore } from "@/services/redux/store/store";

const { showPreview, showError, showGeneralError, openLoader, closeLoader } = vi.hoisted(() => ({
	showPreview: vi.fn(),
	showError: vi.fn(),
	showGeneralError: vi.fn(),
	openLoader: vi.fn(),
	closeLoader: vi.fn(),
}));

vi.mock("@/app/config", () => ({ API_URL: "https://bonuts.test", USE_LOCAL_API: false }));
vi.mock("@/shared/lib/modal", () => ({ useModal: () => ({ ViewEmployee: { show: showPreview } }) }));
vi.mock("@/shared/lib/navigation", () => ({ useAppNavigate: () => ({}) }));
vi.mock("@/shared/ui/loader", () => ({ useLoader: () => ({ openLoader, closeLoader }) }));
vi.mock("@/shared/ui/notification", async (importOriginal) => ({
	...(await importOriginal<typeof import("@/shared/ui/notification")>()),
	showError,
	useNotification: () => ({ showGeneralError }),
}));
vi.mock("@/hooks/use-bnt-translate", () => ({ useBntTranslate: () => ({ t: (key: string) => key }) }));

let store: ReturnType<typeof createStore>;

beforeEach(() => {
	vi.clearAllMocks();
	store = createStore();
});

afterEach(() => {
	store.dispatch(bonutsApi.util.resetApiState());
	vi.unstubAllGlobals();
});

function Wrapper({ children }: PropsWithChildren) {
	return <Provider store={store}>{children}</Provider>;
}

const profileResponse = (id: string, bot = false) => Response.json({ data: { id, attributes: { bot } } });

it("shows a request error once, closes the loader and allows retry", async () => {
	const fetchProfile = vi
		.fn()
		.mockResolvedValueOnce(Response.json({}, { status: 500 }))
		.mockResolvedValueOnce(profileResponse("17"));
	vi.stubGlobal("fetch", fetchProfile);
	const { result } = renderHook(() => useEmployeeUi(), { wrapper: Wrapper });

	await act(() => result.current.showEmployeeModal(17));

	expect(showError).toHaveBeenCalledTimes(1);
	expect(showGeneralError).not.toHaveBeenCalled();
	expect(openLoader).toHaveBeenCalledTimes(1);
	expect(closeLoader).toHaveBeenCalledTimes(1);
	expect(showPreview).not.toHaveBeenCalled();

	await act(() => result.current.showEmployeeModal(17));
	expect(showPreview).toHaveBeenCalledWith({ id: 17, title: "profile" });
});

it("opens only the latest profile across different buttons when responses arrive out of order", async () => {
	const firstResponse = Promise.withResolvers<Response>();
	vi.stubGlobal(
		"fetch",
		vi.fn((request: Request) => (new URL(request.url).pathname === "/profiles/17" ? firstResponse.promise : Promise.resolve(profileResponse("23"))))
	);
	const { result: first } = renderHook(() => useEmployeeUi(), { wrapper: Wrapper });
	const { result: second } = renderHook(() => useEmployeeUi(), { wrapper: Wrapper });

	const firstPreview = first.current.showEmployeeModal(17);
	try {
		await act(() => second.current.showEmployeeModal(23, "Alex"));
	} finally {
		firstResponse.resolve(profileResponse("17"));
		await act(() => firstPreview);
	}

	expect(showPreview.mock.calls).toEqual([[{ id: 23, title: "Alex" }]]);
});

it("keeps bot profiles closed and reports a missing profile payload", async () => {
	vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(profileResponse("17", true)).mockResolvedValueOnce(Response.json({})));
	const { result } = renderHook(() => useEmployeeUi(), { wrapper: Wrapper });

	await act(() => result.current.showEmployeeModal(17));
	expect(showGeneralError).not.toHaveBeenCalled();

	await act(() => result.current.showEmployeeModal(23));
	expect(showGeneralError).toHaveBeenCalledTimes(1);
	expect(showPreview).not.toHaveBeenCalled();
});
