export interface IMedicalHistoryWrite {
	name: string; // name of the illness
	reasonForMedication: string; // reason for medication
	organisationId: number;
	branchId: number;
	encounterId: number | string | null | undefined;
	medicationDate: Date; // date of medication
}

export interface IMedicalHistoryRead extends IMedicalHistoryWrite {
	id: number;
	createdAt: Date;
	updatedAt: Date;
}
