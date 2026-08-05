import { TExaminationSystemCategories } from '../constants/examinationSystemCategories';

export const FINDING_CATEGORIES = [
	'Normal',
	'Abnormal',
	'Eye',
	'Verbal',
	'Motor Response',
];

export type TFindingCategory = (typeof FINDING_CATEGORIES)[number];

export interface ISystemsExaminationWrite {
	finding: string | null | undefined;
	category: TExaminationSystemCategories;
	subCategory?: string;
	findingCategory: TFindingCategory;
	// rships
	encounterId: number | string | null | undefined;
	organisationId: number | string | null | undefined;
	branchId: number | string | null | undefined;
}

export interface ISystemsExaminationRead extends ISystemsExaminationWrite {
	id: number;
	createdAt: Date;
	updatedAt: Date;
}
