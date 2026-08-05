import { BuildOptions, Model, ModelCtor } from 'sequelize/types';
import {
	PatientTypes,
	BranchTypes,
	EncounterTypes,
	OrganisationTypes,
	PermissionTypes,
	UserTypes,
	TriageTypes,
	ReviewSystemTypes,
	SymptomTypes,
	ComplaintTypes,
	MedicalHistoryTypes,
	ExaminationSystemTypes,
	PatientExaminationsystemTypes,
	PatientGeneralExaminationTypes,
} from 'shared-utils';

export type TMCon<T> = ModelCtor<Model<T & object>>;

export interface IModels {
	branches: TMCon<BranchTypes.IBranchRead>;
	organisations: TMCon<OrganisationTypes.IOrganisationRead>;
	users: TMCon<UserTypes.IUserRead>;
	permissions: TMCon<PermissionTypes.IPermissionRead>;
	encounters: TMCon<EncounterTypes.IEncounterRead>;
	patient_registrations: TMCon<PatientTypes.IPatientRead>;
	patient_triage: TMCon<TriageTypes.ITriageRead>;
	complaints: TMCon<ComplaintTypes.IComplaintsRead>;
	symptoms: TMCon<SymptomTypes.ISymptomsRead>;
	patient_review_systems: TMCon<ReviewSystemTypes.IReviewSystemsRead>;
	medical_history: TMCon<MedicalHistoryTypes.IMedicalHistoryRead>;
	examination_systems: TMCon<ExaminationSystemTypes.ISystemsExaminationRead>;
	patient_examination_systems: TMCon<PatientExaminationsystemTypes.IPatientSystemsExaminationRead>;
	patient_general_examination: TMCon<PatientGeneralExaminationTypes.IPatientGeneralExaminationRead>;
}

export type TModelStatic<T> = typeof Model & {
	new (values?: Record<string, unknown>, options?: BuildOptions): T;
} & { associate: (models: IModels) => void };
