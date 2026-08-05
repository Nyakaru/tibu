import * as authentication from '@feathersjs/authentication';
import { IncludeOptions } from 'sequelize/types';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { sequelizeJoinQuery } from 'feathers-fletching';
// Don't remove this comment. It's needed to format import lines nicely.

const { authenticate } = authentication.hooks;

const sequelizeJoin = sequelizeJoinQuery({
	makeIncludeOptions: (association: any) => {
		// Here you can return any standard sequelize options
		const options = {
			required: false, // left outer join
			attributes: [], // append the record's name to result
			nest: true, // append as an obj instead of dot syntax
		} as IncludeOptions;

		if (
			['HasMany', 'BelongsToMany'].includes(association.associationType)
		) {
			options.duplicating = false;
		}

		return options;
	},
});

export default {
	before: {
		all: [authenticate('jwt'), sequelizeJoin],
		find: [],
		get: [],
		create: [],
		update: [],
		patch: [],
		remove: [],
	},

	after: {
		all: [],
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
