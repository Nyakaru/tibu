// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model, BuildOptions } from 'sequelize';
import { HookReturn } from 'sequelize/types/hooks';
import { PatientGeneralExaminationTypes } from 'shared-utils';
import { IApplication } from '#app/declarations';
import { TModelStatic } from '../models.type.utils';

export type TPatientGeneralExaminationModel = Model<
	PatientGeneralExaminationTypes.IPatientGeneralExaminationWrite,
	PatientGeneralExaminationTypes.IPatientGeneralExaminationRead
>;

export default (app: IApplication) => {
	const sequelizeClient: Sequelize = app.get('sequelizeClient');
	const patientGeneralExamination = sequelizeClient.define(
		'patient_general_examination',
		{
			pallor: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			jaundice: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			cyanosis: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			oedema: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			pitting: {
				type: DataTypes.STRING,
				allowNull: false,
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
	) as TModelStatic<TPatientGeneralExaminationModel>;

	patientGeneralExamination.associate = (models) => {
		// Define associations here
		// See https://sequelize.org/master/manual/assocs.html
		patientGeneralExamination.belongsTo(models.organisations);
		patientGeneralExamination.belongsTo(models.branches);
		patientGeneralExamination.belongsTo(models.encounters);
	};

	return patientGeneralExamination;
};
