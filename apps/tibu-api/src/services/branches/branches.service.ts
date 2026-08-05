// Initializes the `properties` service on path `/properties`
import { IApplication } from '../../declarations';
import { Branches } from './branches.class';
import createModel from '../../models/branch.model';
import hooks from './branches.hooks';

export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
	};

	// Initialize our service with any options it requires
	app.use('/branches', new Branches(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('branches');

	service.hooks(hooks);
};
