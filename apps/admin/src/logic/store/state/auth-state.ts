import { StateCreator } from 'zustand/vanilla';
import { Application } from '@feathersjs/feathers';
// types
import { PermissionTypes } from 'shared-utils';

export const mergeArrayUnique = (arr1: any[], arr2: any[]) =>
	arr1.concat(arr2.filter((item) => arr1.indexOf(item) === -1));

export interface IAuthData {
	role: string | null;
	userId: string | null;
	accessToken: string | null;
	fullName: string | null;
	organisationId: string | number | null;
	branchId: string | number | null;
	permissions?: PermissionTypes.TPermission[] | null;
	email?: string | null;
}

export interface IAuthActions {
	login: (payload: { email: string; password: string }) => Promise<{
		success: boolean;
		message: string | null;
		permissions: PermissionTypes.TPermission[];
	}>;
	logout: () => Promise<{
		success: boolean;
	}>;
	setState: (payload: Partial<IAuthData>) => void;
}

export type TAuthStore = IAuthData & IAuthActions;

export const createAuthStore =
	<T extends TAuthStore>(
		client: Application
	): StateCreator<T, [], [], TAuthStore> =>
	(set, get) => ({
		role: null,
		userId: null,
		accessToken: null,
		fullName: null,
		organisationId: null,
		permissions: null,
		branchId: null,
		email: null,
		login: async (payload: { email: string; password: string }) => {
			try {
				const result = await client.authenticate({
					strategy: 'local',
					email: payload.email,
					password: payload.password
				});

				const { permissions = [] } = result.authentication.payload as {
					permissions: PermissionTypes.IPermissionRead[];
				};

				const permissionNames = permissions.map((n) => n.permission);

				const currentPermissions = get().permissions || [];

				const mergedPermissions: PermissionTypes.TPermission[] =
					mergeArrayUnique(currentPermissions, permissionNames);

				set((state) => ({
					...state,
					role: result.authentication.payload.permissions[0].role,
					userId: result.user.id,
					accessToken: result.accessToken,
					fullName: `${result.user.firstName} ${result.user.lastName}`,
					organisationId: result.user.myOrganisationId,
					permissions: mergedPermissions,
					branchId: result.user.myBranchId,
					email: result.user.email
				}));

				return {
					success: true,
					message: null,
					permissions: mergedPermissions
				};
			} catch (error: unknown) {
				set((state) => ({
					...state,
					role: null,
					userId: null,
					accessToken: null,
					fullName: null,
					organisationId: null,
					branchId: null,
					email: null,
					permissions: [] as PermissionTypes.TPermission[]
				}));

				if (error instanceof Error) {
					return {
						success: false,
						message: error.message,
						permissions: [] as PermissionTypes.TPermission[]
					};
				}

				return {
					success: false,
					message: null,
					permissions: [] as PermissionTypes.TPermission[]
				};
			}
		},
		logout: async () => {
			try {
				await client.logout();

				set((state) => ({
					...state,
					role: null,
					userId: null,
					accessToken: null,
					fullName: null,
					organisationId: null,
					permissions: null,
					branchId: null,
					email: null
				}));

				return { success: true };
			} catch (err) {
				return { success: false };
			}
		},
		setState: (payload: Partial<IAuthData>) =>
			set((state) => ({ ...state, ...payload }))
	});
