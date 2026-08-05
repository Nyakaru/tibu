// @local
import { UserTypes } from 'shared-utils';
import { TActions, TSubjects } from '../config';

export const adminActions = async (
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
		[
			'administer',
			'complaints',
			{
				organisationId: user.myOrganisationId,
			},
		],
		['administer', 'uploads'],
		['administer', 'symptoms'],
		[
			'administer',
			'patient-triage',
			{
				organisationId: user.myOrganisationId,
			},
		],
		[
			'administer',
			'patient-review-systems',
			{
				organisationId: user.myOrganisationId,
			},
		],
		[
			'administer',
			'medical-history',
			{
				organisationId: user.myOrganisationId,
			},
		],
		['administer', 'examination-systems'],
		[
			'administer',
			'patient-examination-systems',
			{
				organisationId: user.myOrganisationId,
			},
		],
		[
			'administer',
			'patient-genaral-examination',
			{
				organisationId: user.myOrganisationId,
			},
		],
	];
};
