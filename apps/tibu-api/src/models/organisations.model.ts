// See http://docs.sequelizejs.com/en/latest/docs/models-definition/
// for more of what you can do here.
import { BuildOptions, DataTypes, Model } from 'sequelize';
import { OrganisationTypes } from 'shared-utils';
import { IApplication } from '../declarations';
import { TModelStatic } from './models.type.utils';

export type TOrganisationModel = Model<
	OrganisationTypes.IOrganisationRead,
	OrganisationTypes.IOrganisationWrite
>;

export default (app: IApplication) => {
	const sequelizeClient = app.get('sequelizeClient');
	const organisations = sequelizeClient.define(
		'organisations',
		{
			name: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			type: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'Business',
			},
			email: {
				type: DataTypes.STRING,
				allowNull: false,
				validate: {
					isEmail: true,
				},
			},
			operatingHours: {
				type: DataTypes.JSONB,
				allowNull: false,
				defaultValue: {
					slot1: {
						from: '07:00',
						to: '10:00',
					},
					slot2: {
						from: '10:30',
						to: '13:30',
					},
					slot3: {
						from: '14:00',
						to: '17:00',
					},
				},
			},
			brochure: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			description: {
				type: DataTypes.TEXT,
				allowNull: true,
			},
			promotionText: {
				type: DataTypes.TEXT,
				allowNull: true,
			},
			paymentTerms: {
				type: DataTypes.TEXT,
				allowNull: true,
			},
			logo: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			primaryColor: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			secondaryColor: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			contactNumber: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			address: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			postalAddress: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			coordinates: {
				type: DataTypes.GEOMETRY('POINT'),
				allowNull: true,
			},
			vatNumber: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			website: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			isBenchMark: {
				type: DataTypes.BOOLEAN,
				allowNull: false,
				defaultValue: false,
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
	) as TModelStatic<TOrganisationModel>;

	organisations.associate = (models) => {
		// Define associations here
		// See http://docs.sequelizejs.com/en/latest/docs/association

		organisations.belongsToMany(models.users, {
			through: 'client_organisations',
			as: 'matchedClients',
			foreignKey: 'organisationId',
			otherKey: 'userId',
		});
	};

	return organisations;
};
