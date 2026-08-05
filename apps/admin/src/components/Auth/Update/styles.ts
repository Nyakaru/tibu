import { Theme } from '@mui/material/styles';
import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';
import { authBackground } from '@app/constants/images';

export default makeStyles((theme: Theme) =>
	createStyles({
		background: {
			minHeight: '100vh',
			overflow: 'hidden'
		},
		gridImg: {
			backgroundImage: `url(${authBackground})`,
			backgroundSize: 'cover',
			backgroundRepeat: 'no-repeat',
			backgroundPosition: 'center',
			opacity: 1
		},
		overlay: {
			background: 'rgba(14, 36, 74, 0.85)',
			width: '100%',
			height: '100vh',
			justifyContent: 'center',
			textAlign: 'center',
			zIndex: 1,
			filter: 'drop-shadow(0 0 3px rgba(0, 0, 0, 0.3))'
		},
		centered: {
			position: 'relative',
			top: '45%',
			left: '50%',
			transform: 'translate(-50%, -50%)'
		},
		overlayHeading: {
			color: '#FFFFFF',
			fontSize: 60,

			paddingLeft: theme.spacing(5),
			paddingRight: theme.spacing(5),
			opacity: 1,
			fontWeight: 900,
			boxShadow: 'none'
		},
		overlaySubHeading: {
			color: '#FFFFFF',
			boxShadow: 'none',
			fontSize: 20,

			paddingTop: theme.spacing(2),
			paddingLeft: theme.spacing(10),
			paddingRight: theme.spacing(10),
			justifyContent: 'center',
			textAlign: 'center',
			opacity: 1,
			[theme.breakpoints.down('lg')]: {
				paddingLeft: theme.spacing(2),
				paddingRight: theme.spacing(2)
			}
		},
		drawerPaper: {
			overflow: 'hidden',
			border: '#6ecd44',
			[theme.breakpoints.down('md')]: {
				height: 'auto'
			}
		},
		drawerOverlay: {
			background: '#6ecd44',
			opacity: 1,
			width: '100%',
			height: '100vh',
			[theme.breakpoints.down('md')]: {
				height: 'auto'
			},
			border: 'white'
		},
		closeIcon: {
			color: 'white',
			fontSize: 'xx-large',
			fontWeight: 'bold'
		},
		drawerItems: {
			padding: theme.spacing(5)
		},
		drawerItemsText: {
			fontSize: 30,
			fontWeight: 800,
			letterSpacing: 0,
			color: 'white',
			opacity: 1,

			marginTop: 30,
			overflow: 'hidden'
		},
		drawerItemsLink: {
			textDecoration: 'none'
		},
		paper: {
			padding: theme.spacing(2),
			textAlign: 'center',
			color: theme.palette.text.secondary,
			height: '100vh'
		},
		paperContent: {
			justifyContent: 'center',
			textAlign: 'center',
			position: 'relative',
			top: '45%',
			left: '50%',
			transform: 'translate(-50%, -50%)'
		},
		mbPaperContent: {
			justifyContent: 'center',
			textAlign: 'center',
			marginTop: 70
		},
		baseIcon: {
			// color: '#0D4F9B',
			fontSize: '3rem',
			margin: theme.spacing(1),
			marginTop: theme.spacing(1.5),
			cursor: 'pointer',
			position: 'fixed',
			top: 0,
			left: '95%',
			marginLeft: 'auto',
			[theme.breakpoints.down('md')]: {
				right: -5,
				marginLeft: 'auto'
			}
		},
		welcome: {
			fontSize: 50,
			fontWeight: 800,
			letterSpacing: 0,
			// color: '#0D4F9B',
			opacity: 1,

			[theme.breakpoints.down('md')]: {
				fontSize: 35
			}
		},
		subHeader: {
			fontSize: 17,
			letterSpacing: 0,
			// color: '#0D4F9B',
			opacity: 1,
			marginTop: 10,
			marginBottom: 20,

			[theme.breakpoints.down('md')]: {
				fontSize: 14
			}
		},
		formElement: {
			width: 400,
			opacity: 1,
			color: 'blue',
			marginTop: 15,
			[theme.breakpoints.down('md')]: {
				width: 300
			}
		},
		inputLabel: {
			// color: '#0D4F9B'
		},
		input: {
			// color: '#0D4F9B',
			fontSize: 14,

			[theme.breakpoints.down('md')]: {
				fontSize: 12
			}
		},
		login: {
			fontSize: 17,
			borderRadius: '10px',
			backgroundColor: '#43CC43',
			color: 'white',
			textTransform: 'capitalize',
			border: '1px solid #43CC43',
			width: 300,
			height: 40,
			marginTop: 30,

			'&:hover': {
				backgroundColor: '#33ff33'
			}
		},
		forgot: {
			fontSize: 17,
			letterSpacing: 0,
			// color: '#0D4F9B',
			opacity: 1,
			marginTop: 10,

			[theme.breakpoints.down('md')]: {
				fontSize: 14
			}
		},
		navLink: { textDecoration: 'none' }
	})
);
