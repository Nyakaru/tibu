// Initializes the `patient-genaral-examination` service on path `/patient-genaral-examination`
import { IApplication } from '#app/declarations';
import createModel from '../../../models/patient/patient-genaral-examination.model';
import { PatientGenaralExamination } from './patient-genaral-examination.class';
import hooks from './patient-genaral-examination.hooks';

export default (app: IApplication) => {
	const options = {
		Model: createModel(app),
		paginate: app.get('paginate'),
	};

	// Initialize our service with any options it requires
	app.use(
		'/patient-genaral-examination',
		new PatientGenaralExamination(options, app),
	);

	// Get our initialized service so that we can register hooks
	const service = app.service('patient-genaral-examination');

	service.hooks(hooks);
};
