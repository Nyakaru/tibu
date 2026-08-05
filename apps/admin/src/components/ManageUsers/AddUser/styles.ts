import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';
import { Theme } from '@mui/material';

const styles = makeStyles((theme: Theme) =>
	createStyles({
		flexDiv: {
			flexGrow: 1
		},
		dialogActions: {
			borderTop: 'solid 1.3px rgba(0,0,0,0.25)'
		},
		dialogTitle: {
			backgroundColor: theme.palette.secondary.main,
			color: 'white'
		},
		closeButton: {
			position: 'absolute',
			right: '10px',
			top: '10px'
		},
		dangerButton: {
			color: '#f44336',
			fontWeight: 'bold'
		}
	})
);

export default styles;
