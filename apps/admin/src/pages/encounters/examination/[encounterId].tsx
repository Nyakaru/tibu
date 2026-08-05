import Layout from '@components/Layout/EncounterLayout';
import ExaminationComponent from '@components/ManageEncounters/Examination';

BodyReview.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------

export default function BodyReview() {
	return <ExaminationComponent />;
}
