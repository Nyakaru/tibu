import { BadRequest } from '@feathersjs/errors';
// @app
import { IApplication } from '#app/declarations';
// @local
import AuthUtils from '../auth.utils';

/**
 * Receive the verification request from the client,
 * if the token is valid and the user can be found
 * then can verify the account is valid.
 */
class VerifyEmailToken {
	app: IApplication;

	utils: AuthUtils;

	constructor(app: IApplication) {
		this.utils = new AuthUtils(app);

		this.app = app;
	}

	async create(data: { token: string }) {
		const { token } = data;

		try {
			if (token == null) {
				throw new BadRequest(new Error('Token cannot be null.'));
			}

			const user = await this.utils.RetrieveUserFromToken(token);

			this.app.service('users').patch(user.id, {
				verified: true,
			});

			return {
				data: {
					message: 'User has been verified successfully',
					user,
				},
				meta: {
					code: 204,
				},
			};
		} catch (err: unknown) {
			if (err instanceof Error) {
				throw new BadRequest(err);
			}

			throw err;
		}
	}
}

export default VerifyEmailToken;
