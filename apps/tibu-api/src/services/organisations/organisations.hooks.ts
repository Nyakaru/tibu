import * as authentication from '@feathersjs/authentication';
import { reformatGeometry, formatGeometry } from './organisations.utils';
// Don't remove this comment. It's needed to format import lines nicely.

const { authenticate } = authentication.hooks;

export default {
	before: {
		all: [authenticate('jwt')],
		find: [],
		get: [],
		create: [formatGeometry],
		update: [formatGeometry],
		patch: [formatGeometry],
		remove: [],
	},

	after: {
		all: [reformatGeometry],
		find: [],
		get: [],
		create: [],
		update: [],
		patch: [],
		remove: [],
	},

	error: {
		all: [],
		find: [],
		get: [],
		create: [],
		update: [],
		patch: [],
		remove: [],
	},
};
