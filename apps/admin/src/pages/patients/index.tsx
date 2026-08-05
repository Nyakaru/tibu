import PatientList from 'src/components/ManagePatients';
import Layout from 'src/components/Layout/AdminLayout';

export default function Users() {
	return <PatientList />;
}

// ----------------------------------------------------------------------
Users.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------
