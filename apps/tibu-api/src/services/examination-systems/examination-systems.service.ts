// Initializes the `examination-systems` service on path `/examination-systems`
import { IApplication } from '../../declarations';
import { ExaminationSystems } from './examination-systems.class';
import createModel from '../../models/examination-systems.model';
import hooks from './examination-systems.hooks';

export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
	};

	// Initialize our service with any options it requires
	app.use('/examination-systems', new ExaminationSystems(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('examination-systems');

	service.hooks(hooks);
};
