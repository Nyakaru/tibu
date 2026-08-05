import * as React from 'react';
import { useRouter } from 'next/router';
// @mui
import { List, IconButton, Hidden, Link, Box } from '@mui/material';
// @icons
import { ChevronLeft } from '@mui/icons-material';
// shared ui
import { ImageIcon } from 'shared-ui';
// @local
import { useStore } from '@logic/store';
import { GeneralConstants } from 'shared-utils';
import SuperMenu from './SuperMenu';
import Profile from './ProfileMenu';
import useStyles from './styles';

interface IProps {
	handleDrawerToggle: () => void;
}

const Sidebar = ({ handleDrawerToggle }: IProps) => {
	const router = useRouter();
	const classes = useStyles();
	const { sidebarCollapsed } = useStore((state) => state);
	const { pathname } = router;

	const listItems = (
		<SuperMenu
			handleDrawerToggle={handleDrawerToggle}
			pathname={pathname}
		/>
	);

	return (
		<>
			<div>
				<div className={classes.toolbarIcon}>
					<ImageIcon
						imageIcon={
							sidebarCollapsed
								? GeneralConstants.Icons.TibuLogo
								: '/assets/logo.png'
						}
						sx={
							sidebarCollapsed
								? { height: 35, width: 35, marginY: '-70px' }
								: { height: 200, width: 200, marginY: '-70px' }
						}
					/>

					<Hidden mdUp>
						{handleDrawerToggle ? (
							<IconButton
								className={classes.drawerButton}
								onClick={handleDrawerToggle}
								size="large"
							>
								<ChevronLeft fontSize="large" />
							</IconButton>
						) : null}
					</Hidden>
				</div>
			</div>
			<div className={classes.listItemsAccount}>
				{listItems}
				<List dense>
					<Profile
						handleDrawerToggle={handleDrawerToggle}
						pathname={pathname}
					/>
				</List>
			</div>
		</>
	);
};

export default Sidebar;
