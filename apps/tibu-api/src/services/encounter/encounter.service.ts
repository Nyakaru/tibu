// Initializes the `encounter` service on path `/encounter`
import { IApplication } from '../../declarations';
import { Encounter } from './encounter.class';
import createModel from '../../models/encounter.model';
import hooks from './encounter.hooks';

export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
		whitelist: ['registrations'],
	};

	// Initialize our service with any options it requires
	app.use('/encounter', new Encounter(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('encounter');

	service.hooks(hooks);
};
