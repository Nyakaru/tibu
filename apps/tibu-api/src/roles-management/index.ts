import { Ability, createAliasResolver, AbilityBuilder } from '@casl/ability';
// @local
import { UserTypes, PermissionTypes } from 'shared-utils';
import { IApplication } from '../declarations';
import { TAppAbility } from './config';
import {
	anonymousActions,
	loggedInActions,
	superActions,
	adminActions,
	doctorActions,
	nurseActions,
	financeActions,
	branchAdminActions,
} from './actions';

const resolveAction = createAliasResolver({
	access: ['get', 'find'],
	modify: ['access', 'update', 'patch'],
	administer: ['modify', 'create', 'remove'],
});

const defineAbilitiesForUser = async (
	user: UserTypes.IUserRead | null,
	app: IApplication,
) => {
	const { can, build } = new AbilityBuilder(
		Ability,
	) as AbilityBuilder<TAppAbility>;

	/* Provider is how feathers identifies the source of the connection.
	 * If it is null it means its request triggered by the server, otherwise it could be
	 * a websocket, rest etc...
	 * https://docs.feathersjs.com/api/services.html#params
	 */
	anonymousActions.map(([action, subject, condition]) =>
		can(action, subject, condition),
	);

	if (user != null) {
		const permissionsObjs = (await app.service('permissions').find({
			query: { '$users.id$': user.id },
			paginate: false,
		})) as PermissionTypes.IPermissionRead[];

		const permissions = permissionsObjs.map((n) => n.permission);
		const permissionIds = permissionsObjs.map((n) => n.id);

		loggedInActions(user.id, permissionIds).map(
			([action, subject, condition]) => can(action, subject, condition),
		);

		if (permissions.includes('isDoctor')) {
			(await doctorActions(user)).map(([action, subject, condition]) =>
				can(action, subject, condition),
			);
		}

		if (permissions.includes('isNurse')) {
			(await nurseActions(user)).map(([action, subject, condition]) =>
				can(action, subject, condition),
			);
		}

		if (permissions.includes('isFinance')) {
			(await financeActions(user)).map(([action, subject, condition]) =>
				can(action, subject, condition),
			);
		}

		if (permissions.includes('isAdmin')) {
			(await adminActions(user)).map(([action, subject, condition]) =>
				can(action, subject, condition),
			);
		}

		if (permissions.includes('isSuper')) {
			(await superActions()).map(([action, subject, condition]) =>
				can(action, subject, condition),
			);

			if (permissions.includes('isBranchAdmin')) {
				(await branchAdminActions(user)).map(
					([action, subject, condition]) =>
						can(action, subject, condition),
				);
			}
		}
	}

	return build({ resolveAction });
};

export const allocateAbilitiesToRole =
	(app: IApplication) => async (user: UserTypes.IUserRead | null) => {
		return defineAbilitiesForUser(user, app);
	};
