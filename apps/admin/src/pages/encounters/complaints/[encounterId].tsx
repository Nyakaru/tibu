import Layout from '@components/Layout/EncounterLayout';
import Complaints from '@components/ManageEncounters/complaintsAndHpi';

ComplaintsPage.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------

export default function ComplaintsPage() {
	return <Complaints />;
}
