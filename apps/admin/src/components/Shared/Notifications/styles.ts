import { Theme } from '@mui/material/styles';

import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export default makeStyles((theme: Theme) =>
	createStyles({
		container: {
			display: 'flex',
			justifyContent: 'flex-start'
		},
		drawerPaper: {
			overflow: 'hidden',
			borderTopRightRadius: '0px',
			borderBottomRightRadius: '0px',
			[theme.breakpoints.up('md')]: {
				maxWidth: '320px'
			},
			[theme.breakpoints.down('md')]: {
				width: '100vw'
			}
		},
		fab: {
			height: '45px',
			width: '45px',
			margin: '15px'
		},
		badge: {
			color: 'white !important'
		},
		icon: {
			color: 'white'
		},
		notificationsContainer: {
			padding: '20px',
			paddingTop: '8px',
			overflowY: 'hidden',
			height: '100vh',
			background: theme.palette.secondary.main,
			[theme.breakpoints.down('md')]: {
				width: '100vw'
			},
			[theme.breakpoints.up('md')]: {
				maxWidth: '400px'
			}
		},
		titleContainer: {
			display: 'flex',
			alignItems: 'center',
			padding: theme.spacing(0, 1),
			// necessary for content to be below app bar
			...(theme.mixins.toolbar as any),
			justifyContent: 'space-between'
		},
		title: {
			color: 'white'
		},
		itemsContainer: {
			height: 'calc(100vh - 56px)',
			overflowY: 'auto'
		},
		close: {
			color: 'white'
		}
	})
);
