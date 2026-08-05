import { TBodySystems } from '../constants/bodySystems';

export interface IReviewSystemsWrite {
	sytemReview: string;
	comments: string;
	category: TBodySystems;
	// rships
	encounterId: number | string | null | undefined;
	symptomId: number | string | null | undefined;
	organisationId: number;
	branchId: number;
}

export interface IReviewSystemsRead extends IReviewSystemsWrite {
	id: number;
	createdAt: Date;
	updatedAt: Date;
}
