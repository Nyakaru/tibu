import { Theme } from '@mui/material/styles';

import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export default makeStyles((theme: Theme) =>
	createStyles({
		content: {
			position: 'absolute',
			top: 0,
			left: 0,
			right: 0,
			bottom: 0,
			overflowY: 'auto',
			overflowX: 'hidden',
			paddingLeft: theme.spacing(3),
			paddingRight: theme.spacing(3),
			backgroundColor: 'white'
		}
	})
);
