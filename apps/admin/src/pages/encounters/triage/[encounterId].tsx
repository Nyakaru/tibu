import Layout from '@components/Layout/EncounterLayout';
import Triage from '@components/ManageEncounters/Triage';

TriagePage.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------

export default function TriagePage() {
	return <Triage />;
}
