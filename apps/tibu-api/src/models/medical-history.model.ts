// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model, BuildOptions } from 'sequelize';
import { HookReturn } from 'sequelize/types/hooks';
import { MedicalHistoryTypes } from 'shared-utils';
import { IApplication } from '#app/declarations';
import { TModelStatic } from './models.type.utils';

export type TMedicalHistoryModel = Model<
	MedicalHistoryTypes.IMedicalHistoryWrite,
	MedicalHistoryTypes.IMedicalHistoryRead
>;

export default (app: IApplication) => {
	const sequelizeClient: Sequelize = app.get('sequelizeClient');
	const medicalHistory = sequelizeClient.define(
		'medical_history',
		{
			name: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			reasonForMedication: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			medicationDate: {
				type: DataTypes.DATE,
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
	) as TModelStatic<TMedicalHistoryModel>;

	medicalHistory.associate = (models) => {
		// Define associations here
		// See https://sequelize.org/master/manual/assocs.html
		medicalHistory.belongsTo(models.organisations);
		medicalHistory.belongsTo(models.branches);
		medicalHistory.belongsTo(models.encounters);
	};

	return medicalHistory;
};
