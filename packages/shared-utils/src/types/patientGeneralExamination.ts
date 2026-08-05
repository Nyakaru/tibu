export interface IPatientGeneralExaminationWrite {
	pallor: string;
	jaundice: string;
	cyanosis: string;
	oedema: string;
	pitting: string;
	comments: string;
	// rships
	encounterId: number | string | null | undefined;
	organisationId: number | string | null | undefined;
	branchId: number | string | null | undefined;
}

export interface IPatientGeneralExaminationRead
	extends IPatientGeneralExaminationWrite {
	id: number;
	createdAt: Date;
	updatedAt: Date;
}
