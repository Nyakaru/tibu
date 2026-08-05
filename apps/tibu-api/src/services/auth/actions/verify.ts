import { BadRequest } from '@feathersjs/errors';
// @app
import { IApplication } from '#app/declarations';
// @local
import AuthUtils from '../auth.utils';

class Verify {
	app: IApplication;

	utils: AuthUtils;

	constructor(app: IApplication) {
		this.utils = new AuthUtils(app);

		this.app = app;
	}

	create(data: { presetPassword: string; email: string }) {
		const { presetPassword, email } = data;

		try {
			return this.utils.sendVerificationEmail({
				presetPassword,
				email,
			});
		} catch (err: unknown) {
			if (err instanceof Error) {
				throw new BadRequest(err);
			}

			throw err;
		}
	}
}

// Add this service to the service type index
declare module '#app/declarations' {
	interface ServiceTypes {
		'auth/verify': Verify;
	}
}

export default Verify;
