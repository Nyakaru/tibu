// Initializes the `medical-history` service on path `/medical-history`
import { MedicalHistory } from './medical-history.class';
import createModel from '../../models/medical-history.model';
import hooks from './medical-history.hooks';
import { IApplication } from '#app/declarations';

// Add this service to the service type index
export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
	};

	// Initialize our service with any options it requires
	app.use('/medical-history', new MedicalHistory(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('medical-history');

	service.hooks(hooks);
};
