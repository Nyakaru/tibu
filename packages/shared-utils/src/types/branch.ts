export const BRANCH_TYPES = ['clinic', 'hospital', 'pharmacy'] as const;
export type TBranchTypes = (typeof BRANCH_TYPES)[number];

export interface IBranchWrite {
	name: string;
	branchType: TBranchTypes;
	coordinates?: [number, number];
	country?: string;
	currency?: string;
	countryShortName?: string;
	address?: string;
	region?: string;
	// Relationships
	branchOwnerId: number;
}

export interface IBranchRead extends IBranchWrite {
	id: string;
	createdAt: Date;
	updatedAt: Date;
}
