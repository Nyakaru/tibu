export const PERMISSIONS = [
	'isDoctor',
	'isNurse',
	'isFinance',
	'isAdmin',
	'isSuper',
	'isBranchAdmin',
] as const;
export const ROLES = [
	'doctor',
	'nurse',
	'finance',
	'admin',
	'super',
	'branchAdmin',
] as const;

export type TPermission = (typeof PERMISSIONS)[number];
export type TRole = (typeof ROLES)[number];

export interface IPermissionWrite {
	name: string;
	permission: TPermission;
	organisationId: string;
	risk: number;
	role: TRole;
}

export interface IPermissionRead extends IPermissionWrite {
	id: string;
	createdAt: Date;
	updatedAt: Date;
}
