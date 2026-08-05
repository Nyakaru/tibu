import type { ReactElement } from 'react';
// @components
// import Terms from '@app/components/Shared/TermsAndConditions';

const Page = () => {
	return <div />;
};

Page.getLayout = function getLayout(page: ReactElement) {
	return <div>{page}</div>;
};

export default Page;
