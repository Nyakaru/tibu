/* eslint-disable no-param-reassign */
// See http://docs.sequelizejs.com/en/latest/docs/models-definition/
// for more of what you can do here.
import { BuildOptions, DataTypes, Model } from 'sequelize';
import { BranchTypes } from 'shared-utils';
import { IApplication } from '#app/declarations';
import { TModelStatic } from './models.type.utils';

export type TBranchModel = Model<
	BranchTypes.IBranchWrite,
	BranchTypes.IBranchRead
>;

export default (app: IApplication) => {
	const sequelizeClient = app.get('sequelizeClient');
	const branches = sequelizeClient.define(
		'branches',
		{
			name: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			branchType: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'clinic',
				validate: {
					isIn: {
						args: [[...BranchTypes.BRANCH_TYPES]],
						msg: `Type of branch is not valid`,
					},
				},
			},
			currency: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'KES',
			},
			coordinates: {
				type: DataTypes.GEOMETRY('POINT'),
				allowNull: true,
			},
			country: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			countryShortName: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			// State, Province etc...
			region: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			address: {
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
	) as TModelStatic<TBranchModel>;

	branches.associate = (models) => {
		// Define associations here
		// See http://docs.sequelizejs.com/en/latest/docs/associations/
		branches.belongsTo(models.organisations, {
			as: 'branchOwner',
		});
	};

	return branches;
};
