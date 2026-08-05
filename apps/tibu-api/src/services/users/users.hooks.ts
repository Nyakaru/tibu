import * as feathersAuthentication from '@feathersjs/authentication';
import * as local from '@feathersjs/authentication-local';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { sequelizeJoinQuery } from 'feathers-fletching';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore Need TS Typing
import hydrate from 'feathers-sequelize/hooks/hydrate';
import { IncludeOptions } from 'sequelize/types';
// @local
import { shouldSequelizeModel } from '../app-utils';
import {
	attachAssociations,
	sendNewUserEmail,
	assignRelationships,
	generatePassword,
	updatingPassword,
	addUserPermissions,
} from './users.utils';
// Don't remove this comment. It's needed to format import lines nicely.

const { hashPassword, protect } = local.hooks;

const { authenticate } = feathersAuthentication.hooks;

const sequelizeJoin = sequelizeJoinQuery({
	makeIncludeOptions: (association: any) => {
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
		all: [sequelizeJoin],
		find: [authenticate('jwt'), attachAssociations],
		get: [authenticate('jwt'), attachAssociations],
		create: [generatePassword, hashPassword('password')],
		update: [authenticate('jwt')],
		patch: [
			hashPassword('password'),
			authenticate('jwt'),
			updatingPassword,
		],
		remove: [authenticate('jwt')],
	},

	after: {
		all: [
			// Make sure the password field is never sent to the client
			// Always must be the last hook
			shouldSequelizeModel,
			protect('password'),
		],
		find: [],
		get: [],
		create: [
			// Access sequelize model
			hydrate(),
			addUserPermissions,
			sendNewUserEmail,
		],
		update: [],
		patch: [
			// Access sequelize model
			hydrate(),
			assignRelationships,
		],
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
