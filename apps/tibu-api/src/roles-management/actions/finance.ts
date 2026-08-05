// @local
import { UserTypes } from 'shared-utils';
import { TActions, TSubjects } from '../config';

export const financeActions = async (
	user: UserTypes.IUserRead,
): Promise<[TActions, TSubjects, Record<string, any>?][]> => {
	return [
		[
			'administer',
			'organisations',
			{
				id: user.myOrganisationId,
			},
		],
		[
			'administer',
			'users',
			{
				myOrganisationId: user.myOrganisationId,
			},
		],
		[
			'administer',
			'encounter',
			{
				organisationId: user.myOrganisationId,
			},
		],
		[
			'administer',
			'branches',
			{
				branchOwnerId: user.myOrganisationId,
			},
		],
		[
			'administer',
			'patient-registrations',
			{
				organisationId: user.myOrganisationId,
			},
		],
		['administer', 'permissions'],
	];
};
