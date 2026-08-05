// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model, BuildOptions } from 'sequelize';
import { HookReturn } from 'sequelize/types/hooks';
import { PatientExaminationsystemTypes } from 'shared-utils';
import { IApplication } from '#app/declarations';
import { TModelStatic } from '../models.type.utils';

export type TPatientExaminationSystemsModel = Model<
	PatientExaminationsystemTypes.IPatientSystemsExaminationWrite,
	PatientExaminationsystemTypes.IPatientSystemsExaminationRead
>;

export default (app: IApplication) => {
	const sequelizeClient: Sequelize = app.get('sequelizeClient');
	const patientExaminationSystem = sequelizeClient.define(
		'patient_examination_systems',
		{
			examination: {
				type: DataTypes.JSONB,
				allowNull: true,
			},
			comments: {
				type: DataTypes.STRING,
				allowNull: true,
			},
		},
		{
			hooks: {
				beforeCount(options: BuildOptions): HookReturn {
					// eslint-disable-next-line no-param-reassign
					options.raw = true;
				},
			},
		},
	) as TModelStatic<TPatientExaminationSystemsModel>;

	patientExaminationSystem.associate = (models) => {
		// Define associations here
		// See https://sequelize.org/master/manual/assocs.html
		patientExaminationSystem.belongsTo(models.organisations);
		patientExaminationSystem.belongsTo(models.branches);
		patientExaminationSystem.belongsTo(models.encounters);
	};

	return patientExaminationSystem;
};
