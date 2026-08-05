// Application hooks that run for every service
// Don't remove this comment. It's needed to format import lines nicely.
import { HookContext } from '@feathersjs/feathers';
import { when } from 'feathers-hooks-common';
import * as local from '@feathersjs/authentication-local';
import authenticateUser from './hooks/authenticate';
import authorize from './hooks/abilities';
import log from './hooks/log';

const { protect } = local.hooks;

export const safePaths = ['/auth', '/uploads', '/authentication'];

const whenAuthRequired = (context: HookContext) =>
	context.params.provider != null && !safePaths.includes(`/${context.path}`);

export default {
	before: {
		all: [
			log(),
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			when(whenAuthRequired, authenticateUser, authorize()) as any,
		],
		find: [],
		get: [],
		create: [],
		update: [],
		patch: [],
		remove: [],
	},

	after: {
		all: [log(), protect('password')],
		find: [],
		get: [],
		create: [],
		update: [],
		patch: [],
		remove: [],
	},

	error: {
		all: [log()],
		find: [],
		get: [],
		create: [],
		update: [],
		patch: [],
		remove: [],
	},
};
