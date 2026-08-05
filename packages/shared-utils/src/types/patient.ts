export const GENDER = ['male', 'female', 'other'] as const;
export const STATUS = ['alive', 'deceased'] as const;
export const RSHIP = [
	'parent',
	'child',
	'sibling',
	'spouse',
	'guardian',
	'friend',
];

export type TGender = (typeof GENDER)[number];
export type TStatus = (typeof STATUS)[number];
export type TRship = (typeof RSHIP)[number];

export interface IPatientWrite {
	// personal details
	firstName: string;
	middleName: string;
	lastName: string;
	email: string;
	gender: TGender;
	dob: string | Date;
	status: TStatus;
	contactNumber: string;
	occupation: string;
	signage: string;
	// indetification
	nhif: string | null;
	patientNo: string | null;
	insuranceNo: string | null;
	insurer: string | null;
	// address
	county: string;
	subCounty: string;
	residenceArea: string;
	// next of kin
	kinFirstName: string;
	kinLastName: string;
	kinContactNumber: string;
	kinRelationShip: TRship;
	// rships
	organisationId: number;
	branchId: number;
	// photo
	photoURL: string;
}

export interface IPatientRead extends IPatientWrite {
	id: string;
	createdAt: Date;
	updatedAt: Date;
}
