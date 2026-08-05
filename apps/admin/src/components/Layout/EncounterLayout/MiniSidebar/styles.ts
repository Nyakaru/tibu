import { Theme } from '@mui/material/styles';
import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export default makeStyles((theme: Theme) =>
	createStyles({
		toolbarIcon: {
			padding: '4px 8px',
			height: '130px'
		},
		listItemsAccount: {
			display: 'flex',
			flexDirection: 'column',
			height: '100vh',
			border: '2px solid #e7e7e7',
			width: '200px ',
			backgroundColor: '#fff'
		},
		tibuLogo: {
			[theme.breakpoints.up('md')]: {
				paddingTop: '20px',
				width: '100%',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center'
			}
		},
		drawerButton: {
			color: '#fff'
		},
		image: {
			height: '40px',
			marginRight: '8px'
		},
		sidebarHeader: {
			padding: '10px'
		}
	})
);
