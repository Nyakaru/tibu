// Initializes the `symptoms` service on path `/symptoms`
import { IApplication } from '../../declarations';
import { Symptoms } from './symptoms.class';
import createModel from '../../models/symptoms.model';
import hooks from './symptoms.hooks';

export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
	};

	// Initialize our service with any options it requires
	app.use('/symptoms', new Symptoms(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('symptoms');

	service.hooks(hooks);
};
