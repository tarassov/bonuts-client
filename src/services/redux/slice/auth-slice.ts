import type { TAuthSession, TAuthState } from "@/shared/model/auth";

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: TAuthState = {
	isAuthenticated: false,
	isTenantAuthenticated: false,
};

const slice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		logout: () => initialState,
		authenticate: (_state, action: PayloadAction<TAuthSession>): TAuthState => ({
			...action.payload,
			isAuthenticated: true,
			isTenantAuthenticated: Boolean(action.payload.tenant),
		}),
		selectTenant: (state, action: PayloadAction<string>) => {
			state.tenant = action.payload;
			state.isTenantAuthenticated = state.isAuthenticated && Boolean(state.tenant);
		},
	},
});

export const authActions = slice.actions;
export const authReducer = slice.reducer;
