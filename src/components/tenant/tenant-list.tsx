import type { FC, ReactNode } from "react";
import { Stack, Typography } from "@mui/material";

export const TenantList: FC<{ children: ReactNode; title: string }> = ({ children, title }) => (
	<Stack component="section" spacing={1}>
		<Typography component="h2" variant="h6">
			{title}
		</Typography>
		{children}
	</Stack>
);
