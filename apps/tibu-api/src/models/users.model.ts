// See http://docs.sequelizejs.com/en/latest/docs/models-definition/
// for more of what you can do here.
import { BuildOptions, DataTypes, Model } from 'sequelize';
// @local
import { UserTypes } from 'shared-utils';
import { IApplication } from '../declarations';
import { TModelStatic } from './models.type.utils';

export type TUserModel = Model<UserTypes.IUserRead, UserTypes.IUserWrite>;

export default (app: IApplication) => {
	const sequelizeClient = app.get('sequelizeClient');
	const users = sequelizeClient.define(
		'users',
		{
			firstName: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			lastName: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			email: {
				type: DataTypes.STRING,
				allowNull: false,
				unique: {
					name: 'Duplicate error',
					msg: 'Email address is already in use',
				},
				validate: {
					isEmail: { msg: 'Invalid email address' },
				},
			},
			password: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			contactNumber: {
				type: DataTypes.STRING,
				allowNull: true,
				unique: {
					name: 'Duplicate error',
					msg: 'This number is not available',
				},
				validate: {
					is: {
						args: /^\+[1-9]\d{5,14}$/,
						msg: 'Given number is not valid. Needs to be in the form of +XXXXXXXXX',
					},
				},
			},
			picture: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			verificationCode: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			resetToken: {
				type: DataTypes.TEXT,
				allowNull: true,
			},
			resetCode: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			verified: {
				type: DataTypes.BOOLEAN,
				allowNull: true,
				defaultValue: false,
			},
			address: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			primaryLocation: {
				type: DataTypes.GEOMETRY('POINT'),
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
	) as TModelStatic<TUserModel>;

	users.associate = (models) => {
		// Define associations here
		// See http://docs.sequelizejs.com/en/latest/docs/associations/

		users.belongsToMany(models.permissions, {
			through: 'user_permissions',
			as: 'permissions',
			foreignKey: 'userId',
			otherKey: 'permissionId',
		});

		users.belongsTo(models.organisations, { as: 'myOrganisation' });
		users.belongsTo(models.branches, { as: 'myBranch' });
	};

	return users;
};
