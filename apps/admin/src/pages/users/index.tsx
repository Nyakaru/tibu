import UsersList from 'src/components/ManageUsers';
import Layout from 'src/components/Layout/AdminLayout';

export default function Users() {
	return <UsersList />;
}

// ----------------------------------------------------------------------
Users.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------
