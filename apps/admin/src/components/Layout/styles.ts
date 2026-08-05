import { Drawer, styled } from '@mui/material';

export const classes = {
	appbar: 'appbar',
	toolbar: 'toolbar',
	mobileAppFrame: 'mobileAppFrame',
	drawerDocked: 'drawerDocked',
	drawerPaper: 'drawerPaper',
	paperAnchorDockedLeft: 'paperAnchorDockedLeft',
	container: 'container',
	userToolbar: 'userToolbar',
	appFrame: 'appFrame',
	image: 'image'
};

export const RootStyle = styled('div')(({ theme }) => ({
	background: theme.palette.grey[200],
	[`& .${classes.appbar}`]: {
		display: 'flex',
		overflow: 'hidden'
	},
	[`& .${classes.toolbar}`]: {
		justifyContent: 'space-between'
	},
	[`& .${classes.mobileAppFrame}`]: {
		display: 'flex',
		width: '100vw',
		height: 'calc(100% - 55px)',
		overflow: 'hidden',
		overflowY: 'auto'
	},
	[`& .${classes.appFrame}`]: {
		display: 'flex',
		height: '100vh',
		overflow: 'hidden'
	},
	[`& .${classes.container}`]: {
		flex: 1
	},
	[`& .${classes.userToolbar}`]: {
		justifyContent: 'space-between',
		background: '#fff'
	},
	[`& .${classes.image}`]: {
		height: '30px',
		marginRight: '8px'
	}
}));

export const StyledDrawer = styled(Drawer)<{ sideBarCollapsed?: boolean }>(
	({ theme, sideBarCollapsed }) => ({
		[theme.breakpoints.up('md')]: {
			position: 'relative',
			height: '100%'
		},
		[`& .${classes.drawerPaper}`]: {
			height: '100%',
			position: 'relative',
			whiteSpace: 'nowrap',
			width: sideBarCollapsed ? 70 : 250,
			transition: theme.transitions.create('width', {
				easing: theme.transitions.easing.sharp,
				duration: theme.transitions.duration.enteringScreen
			}),
			overflowX: 'hidden',
			backgroundColor: theme.palette.primary.main
		},
		[`& .${classes.paperAnchorDockedLeft}`]: {
			borderRight: '0px'
		}
	})
);
