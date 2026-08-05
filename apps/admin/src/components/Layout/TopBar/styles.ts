import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export default makeStyles(() =>
	createStyles({
		container: {
			width: '100vw',
			height: '100vh',
			overflowY: 'hidden'
		},
		appbar: {},
		toolbar: {
			display: 'flex',
			backgroundColor: '#ffffff',
			justifyContent: 'space-between'
		},
		main: {
			minHeight: '100%',
			padding: '100px 30px 20px',
			backgroundColor: '#f5f5f5',
			overflowY: 'auto'
		},
		mainIPPage: {
			paddingTop: '70px',
			height: 'calc(100%)',
			overflowY: 'auto'
		},
		logo: {
			height: '40px',
			marginRight: '8px'
		},
		mainAdvisorProperties: {
			height: '100%',
			padding: '70px 50px 0 50px',
			position: 'relative'
		},
		mainAdvisorClients: {
			height: '100%',
			padding: '70px 50px 0 50px',
			position: 'relative'
		}
	})
);
