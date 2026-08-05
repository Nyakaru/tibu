/* eslint-disable class-methods-use-this */
import { BadRequest } from '@feathersjs/errors';
import { Paginated } from '@feathersjs/feathers';
import formData from 'form-data';
import Mailgun from 'mailgun.js';
// @app
import { UserTypes } from 'shared-utils';
import { IApplication } from '#app/declarations';

class ValidateEmail {
	app: IApplication;

	constructor(app: IApplication) {
		this.app = app;
	}

	async get(email: string) {
		try {
			const { total } = (await this.app.service('users').find({
				query: { email },
			})) as Paginated<UserTypes.IUserRead>;

			if (total > 0)
				return {
					isValid: false,
					message: 'Email is already used',
				};

			const mailgun = new Mailgun(formData);

			const client = mailgun.client({
				username: 'api',
				key: process.env.MAILGUN_API_KEY as string,
			});

			const validationRes = await client.validate.get(email);

			return validationRes;
		} catch (err: unknown) {
			if (err instanceof Error) {
				throw new BadRequest(err);
			}

			throw err;
		}
	}
}

export default ValidateEmail;
