// Initializes the `complaints` service on path `/complaints`
import { IApplication } from '../../declarations';
import { Complaints } from './complaints.class';
import createModel from '../../models/complaints.model';
import hooks from './complaints.hooks';

export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
	};

	// Initialize our service with any options it requires
	app.use('/complaints', new Complaints(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('complaints');

	service.hooks(hooks);
};
