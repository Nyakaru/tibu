/* eslint-disable no-console */
import logger from '#app/logger';
import app from './app';

const port = process.env.PORT || app.get('port');
const server = app.listen(port);

process.on('unhandledRejection', (reason: unknown, p: unknown) => {
	console.error('Unhandled Rejection at: Promise ', p, reason);
});

server.on('listening', () => {
	logger.info(
		`Loading environment config for '${process.env.NODE_ENV || 'default'}'`,
	);
	logger.info(' API started on: %s', app.get('apiUrl'));
	logger.info(`Socket.io listening on: ${app.get('websocketPath')}`);
});
