// @local
import { TActions, TSubjects } from '../config';

export const superActions = async (): Promise<
	[TActions, TSubjects, Record<string, any>?][]
> => {
	return [
		['administer', 'organisations'],
		['administer', 'users'],
		['administer', 'encounter'],
		['administer', 'branches'],
		['administer', 'permissions'],
		['administer', 'complaints'],
		['administer', 'uploads'],
		['administer', 'symptoms'],
		['administer', 'patient-registrations'],
		['administer', 'patient-triage'],
		['administer', 'patient-review-systems'],
		['administer', 'medical-history'],
		['administer', 'examination-systems'],
		['administer', 'patient-examination-systems'],
		['administer', 'patient-genaral-examination'],
	];
};
