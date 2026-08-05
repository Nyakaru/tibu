// See http://docs.sequelizejs.com/en/latest/docs/models-definition/
// for more of what you can do here.
import { BuildOptions, DataTypes, Model } from 'sequelize';
// @local
import { PatientTypes } from 'shared-utils';
import { IApplication } from '../../declarations';
import { TModelStatic } from '../models.type.utils';

export type TUserModel = Model<
	PatientTypes.IPatientRead,
	PatientTypes.IPatientWrite
>;

export default (app: IApplication) => {
	const sequelizeClient = app.get('sequelizeClient');
	const patientRegistrations = sequelizeClient.define(
		'patient_registrations',
		{
			firstName: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			middleName: {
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
			gender: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			dob: {
				type: DataTypes.DATE,
				allowNull: false,
			},
			status: {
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
			occupation: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			nhif: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			patientNo: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			insuranceNo: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			insurer: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			county: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			subCounty: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			residenceArea: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			kinFirstName: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			kinLastName: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			kinRelationShip: {
				type: DataTypes.STRING,
				allowNull: true,
			},
			kinContactNumber: {
				type: DataTypes.STRING,
				allowNull: true,
				validate: {
					is: {
						args: /^\+[1-9]\d{5,14}$/,
						msg: 'Given number is not valid. Needs to be in the form of +XXXXXXXXX',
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
	) as TModelStatic<TUserModel>;

	patientRegistrations.associate = (models) => {
		// Define associations here
		// See http://docs.sequelizejs.com/en/latest/docs/associations/
		patientRegistrations.belongsTo(models.organisations);
		patientRegistrations.belongsTo(models.branches);
	};

	return patientRegistrations;
};
