import type { ReactElement } from 'react';
// @components
import AuthLayout from '@components/Auth/AuthLayout';
import SigninComponent from '@components/Auth/Login';

export const SigninPage = () => {
	return <SigninComponent />;
};

SigninPage.getLayout = function getLayout(page: ReactElement) {
	return <AuthLayout>{page}</AuthLayout>;
};

export default SigninPage;
