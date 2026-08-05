export interface IComplaintsWrite {
	location: string;
	duration: string; // no of days, hours, weeks, months, years
	timing: string; // morning, afternoon, evening, night, all day, all night, intermittent, constant
	associatedSymptoms: string[]; // array of symptoms
	painInfluences: string[]; // array of influences
	// rships
	encounterId: number | string | null | undefined;
	organisationId: number;
	branchId: number;
}

export interface IComplaintsRead extends IComplaintsWrite {
	id: number;
	createdAt: Date;
	updatedAt: Date;
}
