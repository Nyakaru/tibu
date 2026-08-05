// Initializes the `organisations` service on path `/organisations`
import { IApplication } from '#app/declarations';
import createModel from '#app/models/organisations.model';
import { Organisations } from './organisations.class';
import hooks from './organisations.hooks';

export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
	};

	// Initialize our service with any options it requires
	app.use('/organisations', new Organisations(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('organisations');

	service.hooks(hooks);
};
