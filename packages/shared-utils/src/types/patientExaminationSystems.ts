import { TExaminationSystemCategories } from '../constants/examinationSystemCategories';
import { TFindingCategory } from './examinationSystems';

export type TSystemExamination = {
	finding: string;
	category: TExaminationSystemCategories;
	subCategory?: string;
	findingCategory: TFindingCategory;
};

export interface IPatientSystemsExaminationWrite {
	examination: TSystemExamination[];
	comments: string;
	// rships
	encounterId: number | string | null | undefined;
	organisationId: number | string | null | undefined;
	branchId: number | string | null | undefined;
}

export interface IPatientSystemsExaminationRead
	extends IPatientSystemsExaminationWrite {
	id: number;
	createdAt: Date;
	updatedAt: Date;
}
