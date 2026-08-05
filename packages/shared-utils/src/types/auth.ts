export interface IAuthWrite {
	email: string;
	password: string;
	strategy: string;
}

export interface IAuthRead {
	userId: string | null;
	accessToken: string | null;
	organisationId: number;
	branchId: number;
}
