import React from 'react';
// @mui
import { styled, Typography } from '@mui/material';
// @components
import { brandName } from '@app/constants/branding';
import PrivacyPolicy from '@components/Shared/PrivacyPolicy';

interface IProps {
	type?: 'login' | 'signUp';
}

const Footer = ({ type }: IProps) => {
	const currentYear = new Date()?.getFullYear() || 2022;
	const signUpCustomDesign =
		type === 'login' ? {} : { marginTop: '3rem', fontSize: 14 };

	const StyledTypography = styled(Typography)(({ theme }) => ({
		color: '#0D4F9B',
		opacity: 1,
		fontSize: 13,
		[theme.breakpoints.down('md')]: {
			fontSize: 12
		},
		textAlign: 'center',
		fontFamily: 'Quicksand',
		letterSpacing: 0,
		justifyContent: 'center',
		...signUpCustomDesign
	}));

	return (
		<StyledTypography>
			{`Copyright © ${currentYear} ${brandName}.`}
			<br />
			All Rights Reserved. <PrivacyPolicy />
		</StyledTypography>
	);
};

export default Footer;
