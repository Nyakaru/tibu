export const PATIENT_STATUS = ['stable', 'urgent', 'emergent', 'dead'] as const;

export type TPatientStatus = (typeof PATIENT_STATUS)[number];

export interface ITriageWrite {
	patientStatus: TPatientStatus;
	temperature: number; // (°C)
	heartRate: number; // (bpm)
	bloodPressure: number; // (mmHg)
	respiratoryRate: number; // (bpm)
	bloodOxygenation: number; // (%)
	weight: number; // (kg)
	height: number; // (cm)
	MUAC: number; // (cm)
	LMP: Date;
	comments: string;
	// rships
	encounterId: number;
	patientId: number;
	organisationId: number;
	branchId: number;
}

export interface ITriageRead extends ITriageWrite {
	id: string;
	createdAt: Date;
	updatedAt: Date;
}
