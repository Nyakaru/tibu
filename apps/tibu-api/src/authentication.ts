import { Params, ServiceAddons } from '@feathersjs/feathers';
import { AuthenticationService, JWTStrategy } from '@feathersjs/authentication';
import { LocalStrategy } from '@feathersjs/authentication-local';
import { expressOauth } from '@feathersjs/authentication-oauth';
// @local
import { UserTypes, PermissionTypes } from 'shared-utils';
import { IApplication } from './declarations';
import globalApp from './app';

declare module './declarations' {
	interface IServiceTypes {
		authentication: AuthenticationService & ServiceAddons<any>;
	}
}

class MyAuthService extends AuthenticationService {
	async getPayload(
		authResult: { user?: UserTypes.IUserRead },
		params: Params,
	) {
		// Call original `getPayload` first
		const payload = await super.getPayload(authResult, params);
		const { user } = authResult;

		if (user) {
			const permissions = (await globalApp.service('permissions').find({
				query: { '$users.id$': user.id },
				paginate: false,
			})) as PermissionTypes.IPermissionRead[];

			payload.permissions = permissions;
		}

		return payload;
	}
}

export default (app: IApplication) => {
	const authentication = new MyAuthService(app);

	authentication.register('jwt', new JWTStrategy());
	authentication.register('local', new LocalStrategy());

	app.use('/authentication', authentication);
	app.configure(expressOauth());
};
