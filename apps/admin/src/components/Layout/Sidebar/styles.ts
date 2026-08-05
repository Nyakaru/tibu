import { Theme } from '@mui/material/styles';
import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export default makeStyles((theme: Theme) =>
	createStyles({
		toolbarIcon: {
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'space-between',
			padding: '0 8px',
			...(theme.mixins.toolbar as any)
		},
		listItemsAccount: {
			display: 'flex',
			flexDirection: 'column',
			justifyContent: 'space-between',
			height: '100vh'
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
		logo: {
			backgroundImage: 'url(/logo.svg)',
			backgroundSize: 'cover',
			backgroundRepeat: 'no-repeat',
			backgroundPosition: 'center',
			height: 200,
			width: 200,
			marginTop: -70,
			marginBottom: -70
		}
	})
);
