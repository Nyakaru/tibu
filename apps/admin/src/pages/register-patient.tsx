import Layout from '@components/Layout/AdminLayout';
import Patient from '@components/ManagePatients/Registration/NewPatient';

export default function PatientRegistration() {
	return <Patient />;
}

// ----------------------------------------------------------------------
PatientRegistration.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------
