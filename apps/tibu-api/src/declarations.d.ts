import { Application as ExpressFeathers } from '@feathersjs/express';
import {
	Service,
	HookContext as FeathersHookContext,
} from '@feathersjs/feathers';
import Sequelize from 'sequelize';
// eslint-disable-next-line import/no-extraneous-dependencies
import '@feathersjs/transport-commons';
import config from '@config/default.json';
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

// A mapping of service names to types. Will be extended in service files.
export interface IEntityServices {
	organisations: Service<OrganisationTypes.IOrganisationRead>;
	users: Service<UserTypes.IUserRead>;
	permissions: Service<PermissionTypes.IPermissionRead>;
	branches: Service<BranchTypes.IBranchRead>;
	encounter: Service<EncounterTypes.IEncounterRead>;
	uploads: Service<unknown>;
	'patient-registrations': Service<PatientTypes.IPatientRead>;
	'patient-triage': TMCon<TriageTypes.ITriageRead>;
	complaints: TMCon<ComplaintTypes.IComplaintsRead>;
	'patient-review-systems': TMCon<ReviewSystemTypes.IReviewSystemsRead>;
	symptoms: TMCon<SymptomTypes.ISymptomsRead>;
	'medical-history': TMCon<MedicalHistoryTypes.IMedicalHistoryRead>;
	'examination-systems': TMCon<ExaminationSystemTypes.ISystemsExaminationRead>;
	'patient-examination-systems': TMCon<PatientExaminationsystemTypes.IPatientSystemsExaminationRead>;
	'patient-genaral-examination': TMCon<PatientGeneralExaminationTypes.IPatientGeneralExaminationRead>;
}

type TConfig = typeof config;

interface IModifiedConfig extends TConfig {
	sequelizeClient: Sequelize.Sequelize;
	'view engine': 'ejs';
}

export type TServiceTypes = IEntityServices;

type TInitialApplication = ExpressFeathers<TServiceTypes>;

type TAppGet = <T extends keyof IModifiedConfig>(path: T) => IModifiedConfig[T];
type TAppSet = <T extends keyof IModifiedConfig>(
	path: T,
	config: IModifiedConfig[T],
) => TInitialApplication;

// The application instance type that will be used everywhere else
export interface IApplication extends Omit<TInitialApplication, 'get' | 'set'> {
	get: TAppGet;
	set: TAppSet;
}

export type TPaths = keyof TServiceTypes;
export type TEntityPaths = keyof IEntityServices;

export interface IAPTHookContext extends FeathersHookContext {
	app: IApplication;
	path: TPaths;
}

export type THookContext = FeathersHookContext;
