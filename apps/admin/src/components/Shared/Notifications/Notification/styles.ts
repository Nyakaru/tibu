import { Theme } from '@mui/material/styles';

import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export default makeStyles((theme: Theme) =>
	createStyles({
		listPrimary: {
			color: 'rgba(255,255,255,0.9)'
		},
		listSecondary: {
			color: 'rgba(255,255,255,0.7)'
		},
		listItem: {
			borderRadius: '25px',
			borderBottom: 'solid 4px transparent',
			backgroundColor: 'rgba(0,0,0,0.1)',
			marginBottom: '8px',
			'&:hover': {
				backgroundColor: 'rgba(0,0,0,0.2)'
			}
		},
		iconWrapper: {
			backgroundColor: theme.palette.secondary.main
		},
		message: {
			fontSize: '13px'
		},
		time: {
			marginTop: '4px',
			fontSize: '11px'
		}
	})
);
