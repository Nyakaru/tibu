import Layout from 'src/components/Layout/AdminLayout';
import AddOrganisation from '@components/ManageOrganisations/AddOrganisation';

// ----------------------------------------------------------------------
Users.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------

export default function Users() {
	return <AddOrganisation />;
}
