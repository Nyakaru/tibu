// See http://docs.sequelizejs.com/en/latest/docs/models-definition/
// for more of what you can do here.
import { BuildOptions, DataTypes, Model } from 'sequelize';
import { PermissionTypes } from 'shared-utils';
import { IApplication } from '../declarations';
import { TModelStatic } from './models.type.utils';

export type TPermissionModel = Model<
	PermissionTypes.IPermissionRead,
	PermissionTypes.IPermissionWrite
>;

export default (app: IApplication) => {
	const sequelizeClient = app.get('sequelizeClient');
	const permissions = sequelizeClient.define(
		'permissions',
		{
			name: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			permission: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			risk: {
				type: DataTypes.INTEGER,
				allowNull: false,
			},
			role: {
				type: DataTypes.STRING,
				allowNull: false,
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
	) as TModelStatic<TPermissionModel>;

	permissions.associate = (models) => {
		// Define associations here
		// See http://docs.sequelizejs.com/en/latest/docs/associations/
		permissions.belongsToMany(models.users, {
			through: 'user_permissions',
			as: 'users',
			foreignKey: 'permissionId',
			otherKey: 'userId',
		});
	};

	return permissions;
};
