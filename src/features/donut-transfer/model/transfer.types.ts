export type TTransferForm = { comment: string; amount: number };

export type TTransferRecipient = {
	id: number;
	name?: string | null;
	avatarUrl?: string | null;
	position?: string | null;
};
