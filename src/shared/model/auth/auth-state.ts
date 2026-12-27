export type TAuthSession = {
	userId: number;
	email: string;
	csrfToken: string;
	tenant: string;
	legacyBearer?: string;
};

export type TAuthState = Partial<TAuthSession> & {
	isAuthenticated: boolean;
	isTenantAuthenticated: boolean;
};
