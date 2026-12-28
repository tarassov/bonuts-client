import type { PropsWithChildren } from "react";

import styles from "./welcome-layout.module.scss";
import { WelcomeRoot } from "./welcome-layout.styles";

export const WelcomeLayout = ({ children }: PropsWithChildren) => (
	<WelcomeRoot>
		<div className={styles.page}>{children}</div>
	</WelcomeRoot>
);

export const WelcomePanel = ({ children }: PropsWithChildren) => <section className={styles.panel}>{children}</section>;
