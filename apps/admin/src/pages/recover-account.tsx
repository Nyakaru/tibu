import type { ReactElement } from 'react';
// @components
import AuthLayout from '@components/Auth/AuthLayout';
import ForgotPassword from '@components/Auth/Forgot';

export const Forgot = () => {
	return <ForgotPassword />;
};

Forgot.getLayout = function getLayout(page: ReactElement) {
	return <AuthLayout>{page}</AuthLayout>;
};

export default Forgot;
