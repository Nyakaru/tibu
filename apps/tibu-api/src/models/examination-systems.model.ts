// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model, BuildOptions } from 'sequelize';
import { HookReturn } from 'sequelize/types/hooks';
import { ExaminationSystemTypes } from 'shared-utils';
import { IApplication } from '#app/declarations';
import { TModelStatic } from './models.type.utils';

export type TExaminationSystemodel = Model<
	ExaminationSystemTypes.ISystemsExaminationWrite,
	ExaminationSystemTypes.ISystemsExaminationRead
>;

export default (app: IApplication) => {
	const sequelizeClient: Sequelize = app.get('sequelizeClient');
	const examinationSystem = sequelizeClient.define(
		'examination_systems',
		{
			finding: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			category: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			subCategory: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			findingCategory: {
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
	) as TModelStatic<TExaminationSystemodel>;

	examinationSystem.associate = (models) => {
		// Define associations here
		// See https://sequelize.org/master/manual/assocs.html
		examinationSystem.belongsTo(models.organisations);
		examinationSystem.belongsTo(models.branches);
		examinationSystem.belongsTo(models.encounters);
	};

	return examinationSystem;
};
