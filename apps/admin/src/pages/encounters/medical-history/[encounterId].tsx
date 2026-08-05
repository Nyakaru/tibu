import Layout from '@components/Layout/EncounterLayout';
import MedicalHistory from '@components/ManageEncounters/MedicalHistory';

MedicalPage.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------

export default function MedicalPage() {
	return <MedicalHistory />;
}
