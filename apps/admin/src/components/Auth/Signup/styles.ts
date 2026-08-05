import { styled } from '@mui/material/styles';
import { Grid, FormControlLabel } from '@mui/material';
// components/utility-components/InputController
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
	InputController,
	PhoneInputController
} from 'shared-ui/src/InputController';

export const StyledGridContainer = styled(Grid)(() => ({
	zIndex: 1000,
	position: 'fixed',
	backgroundColor: 'white',
	height: '100vh',
	width: '100vw',
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'center',
	alignItems: 'center'
}));

export const StyledNedbankImg = styled('img')(({ theme }) => ({
	width: '150px',
	float: 'right',
	justifyContent: 'flex-end',
	[theme.breakpoints.down('md')]: {
		marginTop: 0,
		marginLeft: 10
	}
}));

export const StyledMFCImg = styled('img')(({ theme }) => ({
	width: '250px',
	float: 'right',
	justifyContent: 'flex-end',
	[theme.breakpoints.down('md')]: {
		marginTop: 0,
		marginLeft: 10
	}
}));

export const StyledPlatformImg = styled('img')(({ theme }) => ({
	height: 'auto',
	[theme.breakpoints.up('lg')]: {
		maxHeight: '550px'
	},
	[theme.breakpoints.down('lg')]: {
		width: 200
	}
}));

export const StyledImg = styled('img')(({ theme }) => ({
	width: '300px',
	marginTop: 10,
	opacity: 1,
	[theme.breakpoints.down('sm')]: {
		marginTop: 20
	}
}));

export const StyledCheckIcon = styled(CheckCircleIcon)(({ theme }) => ({
	color: theme.palette.primary.main,
	fontSize: 40
}));

export const StyledInputController = styled(InputController)(({ theme }) => ({
	opacity: 1,
	color: 'blue',
	width: '350px',
	height: 'auto',
	margin: 5,
	[theme.breakpoints.down('sm')]: {
		width: '300px'
	}
}));

export const StyledPhoneInputController = styled(PhoneInputController)(
	({ theme }) => ({
		opacity: 1,
		width: '350px !important',
		height: 'auto',
		margin: 5,
		[theme.breakpoints.down('sm')]: {
			width: '300px'
		}
	})
);

export const StyledSpan = styled('span')(() => ({
	fontWeight: 700
	// color: '#0D4F9B'
}));

export const StyledFormControlLabel = styled(FormControlLabel)(({ theme }) => ({
	// color: '#0D4F9B',
	opacity: 1,
	width: 400,
	[theme.breakpoints.down('md')]: {
		width: 300
	}
}));
