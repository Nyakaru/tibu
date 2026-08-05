// @material-ui
import { alpha, styled } from '@mui/material/styles';
import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';

export const ArrowStyle = styled('span')(({ theme }) => ({
	[theme.breakpoints.up('sm')]: {
		top: -7,
		zIndex: 1,
		width: 12,
		right: 20,
		height: 12,
		content: "''",
		position: 'absolute',
		borderRadius: '0 0 4px 0',
		transform: 'rotate(-135deg)',
		background: theme.palette.background.paper,
		borderRight: `solid 1px ${alpha('#fff', 0.12)}`,
		borderBottom: `solid 1px ${alpha('#fff', 0.12)}`
	}
}));

export default makeStyles(() =>
	createStyles({
		pop: {
			marginTop: 10,
			marginLeft: 5,
			overflow: 'inherit',
			boxShadow: '#fff',
			border: `solid 1px #fff`,
			width: 250,
			borderRadius: '20px'
		}
	})
);
