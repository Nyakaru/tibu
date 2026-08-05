import {
	Ability,
	AbilityClass,
	AbilityBuilder,
	ForcedSubject,
} from '@casl/ability';
// @local
import { UserTypes } from 'shared-utils';

export const actions = [
	'administer',
	'access',
	'modify',
	'create',
	'remove',
] as const;
export type TActions = (typeof actions)[number];

export const subjects = [
	'encounter',
	'branches',
	'patient-registrations',
	'permissions',
	'organisations',
	'authentication',
	'users',
	'complaints',
	'uploads',
	'symptoms',
	'patient-registrations',
	'patient-triage',
	'patient-review-systems',
	'medical-history',
	'examination-systems',
	'patient-examination-systems',
	'patient-genaral-examination',
] as const;

export type TSubjects = (typeof subjects)[number];

type TAppAbilities = [
	(typeof actions)[number],
	(
		| (typeof subjects)[number]
		| ForcedSubject<Exclude<(typeof subjects)[number], 'all'>>
	),
];

export type TAppAbility = Ability<TAppAbilities>;
export const AppAbility = Ability as AbilityClass<TAppAbility>;

export type TDefinePermissions = (
	builder: AbilityBuilder<TAppAbility>,
	user?: UserTypes.IUserRead,
) => void;

export type TRoles =
	| 'isSuper'
	| 'isAdmin'
	| 'isDoctor'
	| 'isNurse'
	| 'isFinance'
	| 'isBranchAdmin'
	| 'anonymous';
