import { Theme } from '@mui/material/styles';

import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export default makeStyles((theme: Theme) =>
	createStyles({
		chevron: {
			color: theme.palette.common.white,
			transition: 'all 300ms',
			minWidth: '35px'
		},
		chevronRotate: {
			color: theme.palette.common.white,
			transform: 'rotate(90deg)',
			transition: 'all 300ms',
			minWidth: '30px'
		},
		icon: {
			color: theme.palette.common.white
		},
		profileIcon: {
			color: theme.palette.common.white,
			height: '20px',
			width: '20px'
		},
		link: {
			textDecoration: 'none'
		},
		profileAndArrowIcon: {
			display: 'flex',
			flexDirection: 'row',
			justifyContent: 'space-between',
			alignItems: 'center'
		},
		menuText: {
			color: 'rgba(255,255,255,0.7)'
		},
		selected: {
			color: 'rgba(255,255,255,1)'
		},
		listText: {
			color: 'rgba(255,255,255,0.7)'
		}
	})
);
