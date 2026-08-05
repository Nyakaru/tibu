import PatientList from 'src/components/ManagePatients';
import Layout from 'src/components/Layout/AdminLayout';
import SingleUser from '@components/User';
// ----------------------------------------------------------------------
User.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------

export default function User() {
	return <SingleUser />;
}
