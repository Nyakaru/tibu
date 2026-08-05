import type { ReactElement } from 'react';
// @components
import RegularSignup from '@components/Auth/Signup';

const Page = () => {
	return <RegularSignup />;
};

Page.getLayout = function getLayout(page: ReactElement) {
	return <div>{page}</div>;
};

export default Page;
