// const pinoLoader = require('pino');
import pinoLoader from 'pino';

const pino = pinoLoader({
	transport: {
		target: 'pino-pretty',
		options: {
			colorize: true,
		},
	},
	name: `${process.env.NODE_ENV || 'dev'}-env`,
	formatters: {
		level(label) {
			return { level: label };
		},
	},
	base: undefined,
	timestamp: false,
});

export default pino;
