/* eslint-disable func-names */
import { Sequelize } from 'sequelize';
// @app
import logger from '#app/logger';
// @local
import { IApplication } from './declarations';

export default (app: IApplication) => {
	const connectionString =
		process.env.DATABASE_URL != null
			? process.env.DATABASE_URL
			: app.get('postgres');

	const currentEnv = process.env.NODE_ENV || 'default';
	const enableSSL = ['production', 'staging'].includes(currentEnv);

	const sequelize = new Sequelize(
		connectionString.split('?sslmode=require')[0],
		{
			dialect: 'postgres',
			dialectOptions: {
				ssl: enableSSL
					? {
							rejectUnauthorized: false,
					  }
					: false,
			},
			logging: false,
			define: {
				freezeTableName: true,
			},
		},
	);

	const oldSetup = app.setup;

	try {
		app.set('sequelizeClient', sequelize);
		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		// @ts-ignore
		// eslint-disable-next-line no-param-reassign
		app.setup = async function (...args) {
			const result = oldSetup.apply(this, args);

			// Set up data relationships
			const { models } = sequelize;

			Object.keys(models).forEach((name) => {
				if ('associate' in models[name]) {
					(models[name] as any).associate(models);
				}
			});

			// Sync to the database
			await sequelize.sync();

			return result;
		};
	} catch (err: unknown) {
		logger.error(err);
	}
};
