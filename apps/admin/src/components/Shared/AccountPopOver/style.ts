import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export default makeStyles(() =>
	createStyles({
		stringAvatar: {
			fontSize: '16px'
		},
		box: {
			padding: 20
		},
		listBox: {
			paddingLeft: 20,
			paddingRight: 20
		},
		h1: {
			textTransform: 'capitalize',
			fontSize: 15
		},
		h2: {
			fontSize: 12
		}
	})
);
