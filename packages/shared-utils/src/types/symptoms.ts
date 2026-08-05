import { TBodySystems } from '../constants/bodySystems';

export interface ISymptomsWrite {
	bodyPart: string;
	symptom: string;
	category: TBodySystems;
	// rships
	encounterId: number | string | null | undefined;
	organisationId: number;
	branchId: number;
}

export interface ISymptomsRead extends ISymptomsWrite {
	id: number;
	createdAt: Date;
	updatedAt: Date;
}
