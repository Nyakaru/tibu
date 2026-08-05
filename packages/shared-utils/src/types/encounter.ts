export const ENCOUNTER_TYPE = [
	'Consultation', // default
	'Investigation',
	'Family Planning',
	'ANC',
	'PNC',
	'Immunization',
	'Virtual Consultation',
	'Pharmacy',
	'Dental',
	'Eye Clinic',
	'Other',
] as const;
export type TEncounterType = (typeof ENCOUNTER_TYPE)[number];

// TODO: Add more fields to the model
export interface IEncounterWrite {
	patientId: string;
	doctorId: string;
	organisationId: number;
	branchId: number;
	encounterTime: Date;
	encounterType: TEncounterType;
}

export interface IEncounterRead extends IEncounterWrite {
	id: number;
	createdAt: Date;
	updatedAt: Date;
}
