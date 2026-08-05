// Initializes the `patient/registrations` service on path `/patient/registrations`
import { IApplication } from '../../../declarations';
import { Registrations } from './registrations.class';
import createModel from '../../../models/patient/registrations.model';
import hooks from './registrations.hooks';

export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
	};

	// Initialize our service with any options it requires
	app.use('/patient-registrations', new Registrations(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('patient-registrations');

	service.hooks(hooks);
};
