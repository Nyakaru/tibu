// See http://docs.sequelizejs.com/en/latest/docs/models-definition/
// for more of what you can do here.
import { BuildOptions, DataTypes, Model } from 'sequelize';
import { TriageTypes } from 'shared-utils';
import { IApplication } from '../../declarations';
import { TModelStatic } from '../models.type.utils';

export type TTriageModel = Model<
	TriageTypes.ITriageRead,
	TriageTypes.ITriageWrite
>;

export default (app: IApplication) => {
	const sequelizeClient = app.get('sequelizeClient');
	const patientTriage = sequelizeClient.define(
		'patient_triage',
		{
			LMP: {
				type: DataTypes.DATE,
				allowNull: true,
			},
			patientStatus: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			temperature: {
				type: DataTypes.INTEGER,
				allowNull: true,
			},
			heartRate: {
				type: DataTypes.INTEGER,
				allowNull: true,
			},
			bloodPressure: {
				type: DataTypes.INTEGER,
				allowNull: true,
			},
			respiratoryRate: {
				type: DataTypes.INTEGER,
				allowNull: true,
			},
			bloodOxygenation: {
				type: DataTypes.INTEGER,
				allowNull: true,
			},
			weight: {
				type: DataTypes.INTEGER,
				allowNull: true,
			},
			height: {
				type: DataTypes.INTEGER,
				allowNull: true,
			},
			MUAC: {
				type: DataTypes.INTEGER,
				allowNull: true,
			},
			comments: {
				type: DataTypes.TEXT,
				allowNull: true,
			},
		},
		{
			hooks: {
				beforeCount(options: BuildOptions) {
					// eslint-disable-next-line no-param-reassign
					options.raw = true;
				},
			},
		},
	) as TModelStatic<TTriageModel>;

	patientTriage.associate = (models) => {
		// Define associations here
		// See http://docs.sequelizejs.com/en/latest/docs/associations/
		patientTriage.belongsTo(models.organisations);
		patientTriage.belongsTo(models.branches);
		patientTriage.belongsTo(models.users, {
			as: 'patient',
		});
		patientTriage.belongsTo(models.encounters);
	};

	return patientTriage;
};
