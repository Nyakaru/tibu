import Layout from '@components/Layout/EncounterLayout';
import BodyReviewComponent from '@components/ManageEncounters/bodyReview';

BodyReview.getLayout = function getLayout(page: React.ReactElement) {
	return <Layout>{page}</Layout>;
};
// ----------------------------------------------------------------------

export default function BodyReview() {
	return <BodyReviewComponent />;
}
