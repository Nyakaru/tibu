import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';
import { Theme } from '@mui/material';

const styles = makeStyles((theme: Theme) =>
	createStyles({
		subTitle: {
			margin: 0,
			fontFamily: '500',
			fontSize: '18px',
			fontWeight: 'bold',
			color: '#2C3242'
		},
		input: {
			'& .MuiInputBase-input': {
				position: 'relative',
				border: '1.5px solid #E3E3E3',
				borderRadius: '5px',
				fontFamily: '500',
				fontWeight: 500,
				background: '#fff',
				fontSize: 14,
				marginBottom: '16px',
				padding: '8px 16px',
				'&:focus': {
					border: '1.5px solid #2a45cd;',
					color: ''
				},
				'&:hover': {
					background: '#d4daf5'
				}
			}
		},
		phoneInput: {
			border: '1.5px solid #94a1e6',
			marginBottom: '16px',
			borderRadius: '4px',
			padding: '8px 16px',
			color: '#2c3242',
			borderColor: '#e3e3e3'
		},
		wrapper: {
			display: 'flex',
			justifyContent: 'center',
			alignItems: 'center',
			width: '100%',
			margin: 'auto',
			borderRadius: '10px'
		},
		defaultButton: {
			boxShadow: 'none',
			textTransform: 'none',
			fontSize: '12px',
			cursor: 'pointer',
			minHeight: 32,
			letterSpacing: '-0.14px',
			fontFamily: 'var(--Primary-Font)',
			fontWeight: 500,
			minWidth: 90,
			padding: '4px 16px',
			display: 'inline-flex',
			alignItems: 'center',
			justifyContent: 'center',
			boxSizing: 'border-box',
			verticalAlign: 'middle',
			background: 'var(--ilara-blue)',
			color: 'var(--ilara-white)',
			'&:hover': {
				background: '#1B2E8D'
			}
		},
		inputLabel: {
			fontWeight: 500,
			color: '#818287',
			marginBottom: '8px'
		}
	})
);

export default styles;
