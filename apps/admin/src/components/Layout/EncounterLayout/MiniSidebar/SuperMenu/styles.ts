import { Theme } from '@mui/material/styles';

import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export default makeStyles((theme: Theme) =>
	createStyles({
		divider: {
			'&:before': {
				borderColor: 'rgba(255,255,255,0.4)'
			},
			'&:after': {
				borderColor: 'rgba(255,255,255,0.4)'
			}
		},
		selected: {
			color: 'rgba(255,255,255,1) !important',
			backgroundColor: 'rgba(0, 0, 0, 0.08) !important'
		},
		menuText: {
			color: theme.palette.text.primary,
			fontWeight: 500
		},
		// Check
		icon: {
			// color: theme.palette.common.white,
			width: 40,
			height: 40
		},
		iconSmaller: {
			// color: theme.palette.common.white,
			width: 30,
			height: 30
		},
		iconAlt: {
			// color: theme.palette.common.white,
			width: 30,
			height: 30
		},
		nested: {
			color: 'rgba(255,255,255,0.7)',
			paddingLeft: theme.spacing(2)
		},
		innerList: {
			backgroundColor: '#000c17'
		},
		chevron: {
			// color: theme.palette.common.white,
			transition: 'all 300ms',
			minWidth: '35px'
		},
		chevronRotate: {
			// color: theme.palette.common.white,
			transform: 'rotate(90deg)',
			transition: 'all 300ms',
			minWidth: '30px'
		},
		nestedSelected: {
			// color: 'rgba(255,255,255,1)',
			paddingLeft: theme.spacing(2)
		},
		subheader: {
			// color: 'rgba(255,255,255,0.4)',
			background: 'transparent'
		}
	})
);
