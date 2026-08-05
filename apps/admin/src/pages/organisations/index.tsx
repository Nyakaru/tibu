import OrganisationsList from 'src/components/ManageOrganisations';
import Layout from 'src/components/Layout/AdminLayout';

// ----------------------------------------------------------------------
Users.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------

export default function Users() {
	return <OrganisationsList />;
}
