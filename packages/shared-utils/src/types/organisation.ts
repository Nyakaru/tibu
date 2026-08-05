export interface IOrganisationWrite {
	name: string;
	about?: string;
	brochure?: string;
	description?: string;
	promotionText?: string;
	paymentTerms?: string;
	logo?: string;
	primaryColor?: string;
	secondaryColor?: string;
	email: string;
	operatingHours?: string;
	contactNumber?: [number, number];
	address?: string;
	coordinates?: string;
	vatNumber?: string;
	website?: string;
	isBenchMark?: boolean;
	type: string;
}

export interface IOrganisationRead extends IOrganisationWrite {
	id: string;
	createdAt: Date;
	updatedAt: Date;
}
