/* eslint-disable no-param-reassign */
// @app
import app from '#app/app';

export const isClient = async (id: string) =>
	Boolean(
		await app.service('users').find({
			query: {
				'$permissions.permission$': 'isClient',
				id,
			},
		}),
	);
