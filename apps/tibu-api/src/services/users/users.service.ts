// Initializes the `users` service on path `/users`
import { IApplication } from '#app/declarations';
import createModel from '#app/models/users.model';
import { Users } from './users.class';
import hooks from './users.hooks';

export default (app: IApplication) => {
	const Model = createModel(app);
	const paginate = app.get('paginate');

	const options = {
		Model,
		paginate,
		whitelist: [
			'$permissions.id$',
			'$permissions.permission$',
			'$permissions.name$',
			'$myOrganisation.id$',
			'$myOrganisation.name$',
		],
	};

	// Initialize our service with any options it requires
	app.use('/users', new Users(options, app));

	// Get our initialized service so that we can register hooks
	const service = app.service('users');

	service.hooks(hooks);
};
