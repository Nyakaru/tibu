import { TActions, TSubjects } from '../config';

export const loggedInActions = (
	userId: string,
	permissionIds: string[],
): [TActions, TSubjects, Record<string, any>?][] => {
	return [
		[
			'administer',
			'users',
			{
				id: Number(userId),
			},
		],
		[
			'access',
			'permissions',
			{
				id: {
					$in: permissionIds,
				},
			},
		],
		['access', 'organisations'],
		['access', 'encounter'],
		['access', 'branches'],
		['access', 'patient-registrations'],
	];
};
