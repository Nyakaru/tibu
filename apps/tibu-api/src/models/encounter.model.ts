// See http://docs.sequelizejs.com/en/latest/docs/models-definition/
// for more of what you can do here.
import { BuildOptions, DataTypes, Model } from 'sequelize';
import { EncounterTypes } from 'shared-utils';
import { IApplication } from '../declarations';
import { TModelStatic } from './models.type.utils';

export type TEncountersModel = Model<
	EncounterTypes.IEncounterRead,
	EncounterTypes.IEncounterWrite
>;

export default (app: IApplication) => {
	const sequelizeClient = app.get('sequelizeClient');
	const encounters = sequelizeClient.define(
		'encounters',
		{
			encounterTime: {
				type: DataTypes.DATE,
				allowNull: false,
			},
			encounterType: {
				type: DataTypes.STRING,
				defaultValue: 'Consultation',
				validate: {
					isIn: {
						args: [[...EncounterTypes.ENCOUNTER_TYPE]],
						msg: `Type is not valid`,
					},
				},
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
	) as TModelStatic<TEncountersModel>;

	encounters.associate = (models) => {
		// Define associations here
		// See http://docs.sequelizejs.com/en/latest/docs/associations/
		encounters.belongsTo(models.organisations);
		encounters.belongsTo(models.branches);
		encounters.belongsTo(models.patient_registrations, {
			as: 'patient',
		});
		encounters.belongsTo(models.users, {
			as: 'doctor',
		});
	};

	return encounters;
};
