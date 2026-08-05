import React, { useState } from 'react';
// @mui
import { Hidden, IconButton, AppBar, Toolbar, Stack } from '@mui/material';
// @icons
import { Menu as MenuIcon } from '@mui/icons-material';
// @components
import Notifications from '@components/Shared/Notifications';
import AccountPopover from '@components/Shared/AccountPopOver';
// @local
import { useStore } from '@logic/store';
import Sidebar from '../Sidebar';
import MiniSidebar from './MiniSidebar';
import { RootStyle, StyledDrawer, classes } from '../styles';

interface IProps {
	children?: React.ReactElement;
}

const Layout = ({ children }: IProps) => {
	// const classes = useStyles();

	const [mobileOpen, setMobileOpen] = useState(false);
	const { sidebarCollapsed } = useStore((state) => state);

	const handleDrawerToggle = () => {
		setMobileOpen(!mobileOpen);
	};

	return (
		<RootStyle>
			<Hidden mdUp>
				<AppBar
					className={classes.appbar}
					position="sticky"
					variant="outlined"
				>
					<Toolbar className={classes.toolbar}>
						<IconButton
							color="inherit"
							aria-label="Menu"
							title="Menu"
							onClick={handleDrawerToggle}
							size="large"
						>
							<MenuIcon fontSize="large" />
						</IconButton>
					</Toolbar>
				</AppBar>
				<div className={classes.mobileAppFrame}>
					<StyledDrawer
						sideBarCollapsed={sidebarCollapsed}
						variant="temporary"
						open={mobileOpen}
						classes={{
							paper: classes.drawerPaper,
							paperAnchorDockedLeft: classes.paperAnchorDockedLeft
						}}
						onBackdropClick={handleDrawerToggle}
					>
						<Sidebar handleDrawerToggle={handleDrawerToggle} />
					</StyledDrawer>

					{children}
				</div>
			</Hidden>

			<Hidden mdDown implementation="css">
				<div className={classes.appFrame}>
					<StyledDrawer
						sideBarCollapsed={sidebarCollapsed}
						variant="permanent"
						open={mobileOpen}
						classes={{
							paper: classes.drawerPaper,
							paperAnchorDockedLeft: classes.paperAnchorDockedLeft
						}}
					>
						<Sidebar handleDrawerToggle={handleDrawerToggle} />
					</StyledDrawer>
					<MiniSidebar handleDrawerToggle={handleDrawerToggle} />
					<div className={classes.container}>
						<AppBar
							position="static"
							color="default"
							className={classes.userToolbar}
							variant="outlined"
						>
							<Toolbar>
								<IconButton disabled sx={{ flexGrow: 1 }} />
								<Stack spacing={3} direction="row">
									<Notifications type="super" />

									<AccountPopover />
								</Stack>
							</Toolbar>
						</AppBar>

						<div
							style={{
								height: 'calc(100vh - 60px)'
							}}
						>
							<div className={classes.appFrame}>
								<div className={classes.container}>
									<AppBar
										sx={{ height: '40px' }}
										position="static"
										color="default"
										variant="outlined"
									>
										<Toolbar />
									</AppBar>
									{children}
								</div>
							</div>
						</div>
					</div>
				</div>
			</Hidden>
		</RootStyle>
	);
};

export default Layout;
