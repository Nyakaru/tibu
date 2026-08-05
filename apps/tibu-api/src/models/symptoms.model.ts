/* eslint-disable no-param-reassign */
// See http://docs.sequelizejs.com/en/latest/docs/models-definition/
// for more of what you can do here.
import { BuildOptions, DataTypes, Model } from 'sequelize';
import { SymptomTypes, BodySystemsCategories } from 'shared-utils';
import { IApplication } from '#app/declarations';
import { TModelStatic } from './models.type.utils';

export type TSymptomModel = Model<
	SymptomTypes.ISymptomsWrite,
	SymptomTypes.ISymptomsRead
>;

export default (app: IApplication) => {
	const sequelizeClient = app.get('sequelizeClient');
	const symptoms = sequelizeClient.define(
		'symptoms',
		{
			category: {
				type: DataTypes.STRING,
				defaultValue: 'consultation',
				validate: {
					isIn: {
						args: [[...BodySystemsCategories.BODY_SYSTEMS]],
						msg: `Type of category is not valid`,
					},
				},
			},
			bodyPart: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			symptom: {
				type: DataTypes.STRING,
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
	) as TModelStatic<TSymptomModel>;

	symptoms.associate = (models) => {
		// Define associations here
		// See http://docs.sequelizejs.com/en/latest/docs/associations/
		symptoms.belongsTo(models.organisations);
		symptoms.belongsTo(models.branches);
		symptoms.belongsTo(models.encounters);
	};

	return symptoms;
};
