// Initializes the `patient-examination-systems` service on path `/patient-examination-systems`
import { IApplication } from '#app/declarations';
import createModel from '../../../models/patient/patient-examination-systems.model';
import { PatientExaminationSystems } from './patient-examination-systems.class';
import hooks from './patient-examination-systems.hooks';

export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
	};

	// Initialize our service with any options it requires
	app.use(
		'/patient-examination-systems',
		new PatientExaminationSystems(options, app),
	);

	// Get our initialized service so that we can register hooks
	const service = app.service('patient-examination-systems');

	service.hooks(hooks);
};
