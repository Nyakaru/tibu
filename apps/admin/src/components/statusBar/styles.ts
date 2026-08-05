import { styled } from '@mui/material';

export const classes = {
	appbar: 'appbar',
	drawer: 'drawer',
	header: 'header',
	overview: 'overview',
	body: 'body',
	grid: 'grid'
};
export const RootStyle = styled('div')(({ theme }) => ({
	[`& .${classes.appbar}`]: {
		width: '25vw',
		marginLeft: '71%',
		height: '89.5vh',
		marginTop: '20px'
	},
	[`& .${classes.drawer}`]: {
		width: '30px',
		marginLeft: '95%',
		height: '20px',
		marginTop: '8px'
	},
	[`& .${classes.header}`]: {
		width: '24vw',
		padding: '10px'
	},
	[`& .${classes.overview}`]: {
		width: '24vw',
		marginTop: '10px'
	},
	[`& .${classes.body}`]: {
		padding: '10px'
	},
	[`& .${classes.grid}`]: {
		marginLeft: '40px'
	}
}));
