import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export default makeStyles(() =>
	createStyles({
		loader: {
			zIndex: 1000,
			position: 'fixed',
			backgroundColor: 'white',
			height: '100vh',
			width: '100vw',
			display: 'flex',
			flexDirection: 'column',
			justifyContent: 'center',
			alignItems: 'center'
		}
	})
);
