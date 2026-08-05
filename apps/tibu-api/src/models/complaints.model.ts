/* eslint-disable no-param-reassign */
// See http://docs.sequelizejs.com/en/latest/docs/models-definition/
// for more of what you can do here.
import { BuildOptions, DataTypes, Model } from 'sequelize';
import { ComplaintTypes } from 'shared-utils';
import { IApplication } from '#app/declarations';
import { TModelStatic } from './models.type.utils';

export type TComplaintModel = Model<
	ComplaintTypes.IComplaintsWrite,
	ComplaintTypes.IComplaintsRead
>;

export default (app: IApplication) => {
	const sequelizeClient = app.get('sequelizeClient');
	const complaints = sequelizeClient.define(
		'complaints',
		{
			location: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			duration: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			timing: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			associatedSymptoms: {
				type: DataTypes.JSONB,
				allowNull: true,
				defaultValue: [],
			},
			painInfluences: {
				type: DataTypes.JSONB,
				allowNull: true,
				defaultValue: [],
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
	) as TModelStatic<TComplaintModel>;

	complaints.associate = (models) => {
		// Define associations here
		// See http://docs.sequelizejs.com/en/latest/docs/associations/
		complaints.belongsTo(models.organisations);
		complaints.belongsTo(models.branches);
		complaints.belongsTo(models.encounters);
	};

	return complaints;
};
