import Layout from 'src/components/Layout/AdminLayout';
import AddBranch from '@components/ManageBranches/AddBranch';

// ----------------------------------------------------------------------
Users.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------

export default function Users() {
	return <AddBranch />;
}
