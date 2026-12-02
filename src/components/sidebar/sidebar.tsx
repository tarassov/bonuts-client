import { FC, useContext } from "react";
import { Divider, useMediaQuery } from "@mui/material";
import { Theme } from "@mui/material/styles";

import { BntTransparentButton } from "@/shared/ui/buttons";
import { BntDrawer, BntDrawerHeader } from "@/shared/ui/drawer";
import { BonutsWordmarkSvg as BonutsFullIcon, BonutsIconUrl } from "@/shared/ui/icons";

import { BntMainMenu } from "../main-menu/main-menu";

import { AppContext } from "context/app-context";

const BntSidebar: FC = () => {
	const { isDrawerOpen } = useContext(AppContext);
	const matches = useMediaQuery((theme: Theme) => theme.breakpoints.up("sm"));
	const { toggleDrawer } = useContext(AppContext);
	return (
		<div>
			{matches && (
				<BntDrawer variant="permanent" open={isDrawerOpen}>
					<BntDrawerHeader sx={{ padding: 0 }}>
						<BntTransparentButton onClick={toggleDrawer} sx={{ width: "100%", height: "100%", padding: 0 }}>
							{isDrawerOpen ? <BonutsFullIcon style={{ width: "128px", height: "50px" }} /> : <img src={BonutsIconUrl} alt="" width={50} height={50} />}
						</BntTransparentButton>
					</BntDrawerHeader>
					<Divider />
					<BntMainMenu showFullName={isDrawerOpen} showTooltip={!isDrawerOpen} />
				</BntDrawer>
			)}
		</div>
	);
};

export default BntSidebar;
