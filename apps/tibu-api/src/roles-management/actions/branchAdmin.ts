// @local
import { UserTypes } from 'shared-utils';
import { TActions, TSubjects } from '../config';

export const branchAdminActions = async (
	user: UserTypes.IUserRead,
): Promise<[TActions, TSubjects, Record<string, any>?][]> => {
	return [
		[
			'access',
			'organisations',
			{
				id: user.myOrganisationId,
			},
		],
		[
			'administer',
			'users',
			{
				myBranchId: user.myBranchId,
			},
		],
		[
			'administer',
			'encounter',
			{
				branchId: user.myBranchId,
			},
		],
		[
			'administer',
			'branches',
			{
				id: user.myBranchId,
			},
		],
		[
			'administer',
			'patient-registrations',
			{
				branchId: user.myBranchId,
			},
		],
		['administer', 'permissions'],
		[
			'administer',
			'complaints',
			{
				branchId: user.myBranchId,
			},
		],
		['administer', 'uploads'],
		['administer', 'symptoms'],
		[
			'administer',
			'patient-triage',
			{
				branchId: user.myBranchId,
			},
		],
		[
			'administer',
			'patient-review-systems',
			{
				branchId: user.myBranchId,
			},
		],
		[
			'administer',
			'medical-history',
			{
				branchId: user.myBranchId,
			},
		],
		['administer', 'examination-systems'],
		[
			'administer',
			'patient-examination-systems',
			{
				branchId: user.myBranchId,
			},
		],
		[
			'administer',
			'patient-genaral-examination',
			{
				branchId: user.myBranchId,
			},
		],
	];
};
