import * as authentication from '@feathersjs/authentication';
import { filterUniqueReviewSystemsByEncounterId } from './review-systems.utils';
import { shouldSequelizeModel } from '#app/services/app-utils';
// Don't remove this comment. It's needed to format import lines nicely.

const { authenticate } = authentication.hooks;

export default {
	before: {
		all: [authenticate('jwt')],
		find: [],
		get: [],
		create: [filterUniqueReviewSystemsByEncounterId],
		update: [],
		patch: [],
		remove: [],
	},

	after: {
		all: [shouldSequelizeModel],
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
