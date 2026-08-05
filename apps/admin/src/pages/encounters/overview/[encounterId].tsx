import Layout from '@components/Layout/EncounterLayout';
import Patient from '@components/ManagePatients/Registration/NewPatient';

// ----------------------------------------------------------------------
PatientRegistration.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------

export default function PatientRegistration() {
	return <>overview</>;
}
