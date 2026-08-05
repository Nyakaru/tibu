import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';
import { Theme } from '@mui/material/styles';

export default makeStyles((theme: Theme) =>
	createStyles({
		contentContainer: {
			height: '100vh',
			overflowY: 'hidden'
		},
		container: {
			marginTop: '70px',
			paddingBottom: '20px',
			maxWidth: '500px',
			margin: 'auto'
		},
		submitButton: {
			alignSelf: 'flex-end'
		},
		submitContainer: {
			display: 'flex',
			justifyContent: 'center',
			flexDirection: 'column'
		},
		link: {
			marginTop: theme.spacing(2),
			textDecoration: 'none',
			color: '#777',
			fontWeight: 100,

			'&:hover': {
				cursor: 'pointer'
			},
			'&:after': {
				content: '""',
				borderBottom: `solid 2px ${theme.palette.secondary.main}`
			}
		},
		textLink: {
			textDecoration: 'none',
			color: '#777',
			fontWeight: 100,

			'&:hover': {
				cursor: 'pointer'
			}
		},
		linksGroup: {
			display: 'flex',
			justifyContent: 'space-between',
			alignItems: 'center',
			flexDirection: 'row'
		},
		logoLink: {
			display: 'flex',
			justifyContent: 'center',
			alignItems: 'center',
			marginBottom: theme.spacing(2),
			textDecoration: 'none',
			color: '#777',
			fontWeight: 100,

			'&:after': {
				content: '""',
				borderBottom: `solid 2px ${theme.palette.secondary.main}`
			}
		},
		logo: {
			height: '60px'
		}
	})
);
