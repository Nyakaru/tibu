import { PermissionTypes } from '..';

export interface IUserWrite {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	contactNumber: string;
	picture: string;
	verified: boolean;
	verificationCode: string | null;
	resetToken: string | null;
	resetCode: string | null;
	primaryLocation: { type: 'Point'; coordinates: [number, number] } | null;
	address: string;
	// rships
	myOrganisationId: number;
	myBranchId: number;
}

export interface IUserRead extends Omit<IUserWrite, 'primaryLocation'> {
	permissions: PermissionTypes.IPermissionRead[];
	id: string;
	primaryLocation: [number, number];
	createdAt: Date;
	updatedAt: Date;
}
