// A hook that logs service method before, after and error
// See https://github.com/winstonjs/winston for documentation
// about the logger.
import { HookContext } from '@feathersjs/feathers';
import * as Sentry from '@sentry/node';
// @app
import logger from '#app/logger';

const logs = () => {
	return (context: HookContext) => {
		if (context.error && !context.result) {
			// eslint-disable-next-line no-console
			console.error(context.error);

			logger.info(
				`Status Code:: ${context.error.code}; Type:: ${context.type}; Service:: app.service('${context.path}').${context.method}()`,
			);

			if (context.error.code === 401) {
				logger.warn('User not Authenticated');
			} else {
				logger.error(context.error.stack);
				Sentry.captureException(context.error);
			}
		}
	};
};

export default logs;
