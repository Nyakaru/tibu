/* eslint-disable no-param-reassign */
// See http://docs.sequelizejs.com/en/latest/docs/models-definition/
// for more of what you can do here.
import { BuildOptions, DataTypes, Model } from 'sequelize';
import { ReviewSystemTypes, BodySystemsCategories } from 'shared-utils';
import { IApplication } from '#app/declarations';
import { TModelStatic } from '../models.type.utils';

export type TReviewSystemsModel = Model<
	ReviewSystemTypes.IReviewSystemsWrite,
	ReviewSystemTypes.IReviewSystemsRead
>;

export default (app: IApplication) => {
	const sequelizeClient = app.get('sequelizeClient');
	const patientReviewSystems = sequelizeClient.define(
		'patient_review_systems',
		{
			category: {
				type: DataTypes.STRING,
				allowNull: true,
				validate: {
					isIn: {
						args: [[...BodySystemsCategories.BODY_SYSTEMS]],
						msg: `Type of category is not valid`,
					},
				},
			},
			sytemReview: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			comments: {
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
	) as TModelStatic<TReviewSystemsModel>;

	patientReviewSystems.associate = (models) => {
		// Define associations here
		// See http://docs.sequelizejs.com/en/latest/docs/associations/
		patientReviewSystems.belongsTo(models.organisations);
		patientReviewSystems.belongsTo(models.branches);
		patientReviewSystems.belongsTo(models.encounters);
		patientReviewSystems.belongsTo(models.symptoms);
	};

	return patientReviewSystems;
};
