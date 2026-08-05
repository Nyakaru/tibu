import type { ReactElement } from 'react';
// @components
import AuthLayout from '@components/Auth/AuthLayout';
import ResendVerify from '@components/Auth/Verify';

const SendVerification = () => {
	return <ResendVerify />;
};

SendVerification.getLayout = function getLayout(page: ReactElement) {
	return <AuthLayout>{page}</AuthLayout>;
};

export default SendVerification;
