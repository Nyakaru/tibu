// Initializes the `patient-review-systems` service on path `/patient-review-systems`
import { IApplication } from '../../../declarations';
import { PatientReviewSystems } from './review-systems.class';
import createModel from '../../../models/patient/review-systems.model';
import hooks from './review-systems.hooks';

// Add this service to the service type index
export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
		multi: true,
	};

	// Initialize our service with any options it requires
	app.use('/patient-review-systems', new PatientReviewSystems(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('patient-review-systems');

	service.hooks(hooks);
};
