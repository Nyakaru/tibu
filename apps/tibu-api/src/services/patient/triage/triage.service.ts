// Initializes the `patient-triage` service on path `/patient-triage`
import { IApplication } from '../../../declarations';
import { PatientTriage } from './triage.class';
import createModel from '../../../models/patient/triage.model';
import hooks from './triage.hooks';

export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
	};

	// Initialize our service with any options it requires
	app.use('/patient-triage', new PatientTriage(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('patient-triage');

	service.hooks(hooks);
};
