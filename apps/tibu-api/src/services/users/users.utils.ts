/* eslint-disable no-param-reassign */
import { HookContext } from '@feathersjs/feathers';
import Sequelize from 'sequelize';
import bcrypt from 'bcryptjs';
import errors, { BadRequest } from '@feathersjs/errors';
import * as R from 'ramda';
// @app
import { PermissionTypes } from 'shared-utils';
import { IAPTHookContext } from '#app/declarations';
// @local
import { shouldSequelizeModel, generateCode } from '../app-utils';

export const attachAssociations = async (context: HookContext) => {
	const sequelize: Sequelize.Sequelize = context.app.get('sequelizeClient');
	const { permissions } = sequelize.models;

	// Shift the param in context.params so it is not used in the DB query and is accessible
	// via context.params.$loadEager, for example in the casljs authorize function.
	if (context.params.query?.$loadEager) {
		context.params.$loadEager = context.params.query?.$loadEager;
		delete context.params.query?.$loadEager;
	}

	const { $loadEager = [] } = context.params;

	context.params.sequelize = {
		raw: false,
		include: [],
		...context.params.sequelize,
	};

	if ($loadEager) {
		if ($loadEager.includes('permissions')) {
			context.params.sequelize.include.push({
				model: permissions,
				as: 'permissions',
				attributes: ['id', 'permission', 'name', 'risk'],
			});
		}
	}

	return context;
};

export const comparePassword = async (
	currentPassword: string,
	storedPassword: string,
) => {
	const isValid = new Promise((resolve, reject) => {
		bcrypt.compare(currentPassword, storedPassword, (error, result) => {
			if (error) {
				reject(error);
			} else if (result) {
				resolve(true);
			} else {
				resolve(false);
			}
		});
	});

	return isValid;
};

export const addUserPermissions = async (context: HookContext) => {
	const newUser = context.result;
	const { installerId } = context.data;

	const action = context.data.action || context.params.action;

	if (
		context.data.permissionIds != null &&
		context.data.permissionIds.length > 0
	) {
		await newUser.setPermissions(context.data.permissionIds);
	}

	if (action === 'create-client') {
		if (installerId != null) {
			// add user id to client organisations
			await newUser.setMatchedInstallers([installerId]);
		}

		const { data } = await context.app.service('permissions').find({
			query: {
				permission: 'isClient',
			},
		});

		if (data != null && data.length > 0) {
			const permissionIds = data.map(
				(n: PermissionTypes.IPermissionRead) => n.id,
			);

			await newUser.setPermissions(permissionIds);
		}
	}

	if (action === 'create-epc-user') {
		const { data } = await context.app.service('permissions').find({
			query: {
				permission: 'isEPCAdmin',
			},
		});

		if (data != null && data.length > 0) {
			const permissionIds = data.map(
				(n: PermissionTypes.IPermissionRead) => n.id,
			);

			await newUser.setPermissions(permissionIds);
		}
	}

	if (action === 'create-supplier') {
		const { data } = await context.app.service('permissions').find({
			query: {
				permission: 'isSupplier',
			},
		});

		if (data != null && data.length > 0) {
			const permissionIds = data.map(
				(n: PermissionTypes.IPermissionRead) => n.id,
			);

			await newUser.setPermissions(permissionIds);
		}
	}

	if (action === 'create-sales-rep') {
		const { data } = await context.app.service('permissions').find({
			query: {
				permission: 'isSalesRep',
			},
		});

		if (data != null && data.length > 0) {
			const permissionIds = data.map(
				(n: PermissionTypes.IPermissionRead) => n.id,
			);

			await newUser.setPermissions(permissionIds);
		}
	}

	return shouldSequelizeModel(context);
};

export const assignRelationships = async (context: HookContext) => {
	const newUser = context.result;
	const { permissionIds } = context.data;

	if (permissionIds != null && permissionIds.length > 0) {
		await newUser.setPermissions(permissionIds);
	}

	return shouldSequelizeModel(context);
};

export const updatingPassword = async (context: HookContext) => {
	const { params } = context as IAPTHookContext;
	const action = R.path(['data', 'action'], context);
	const currentPassword = R.path(
		['data', 'currentPassword'],
		context,
	) as string;

	delete context.data.action;
	delete context.data.currentPassword;

	const { user } = params;

	if (action === 'update-password') {
		if (user == null) {
			throw new BadRequest('No user was provided');
		}

		const userPasswordFromDb = user.password;
		const isValid = await comparePassword(
			currentPassword,
			userPasswordFromDb,
		);

		if (isValid) {
			return context;
			// eslint-disable-next-line no-else-return
		} else {
			throw new errors.Forbidden('incorrect current password');
		}
	}

	return context;
};

export const sendNewUserEmail = async (context: HookContext) => {
	context.app.service('auth/verify').create({
		email: context.result.email,
		presetPassword: context.data.unhashed,
	});

	if (context.data.unhashed != null) delete context.data.unhashed;

	return context;
};

export const generatePassword = async (context: HookContext) => {
	const { password } = context.data;

	if (password == null) {
		const pass = generateCode(6);

		context.data.password = pass;
		context.data.unhashed = pass;
	}

	return context;
};
