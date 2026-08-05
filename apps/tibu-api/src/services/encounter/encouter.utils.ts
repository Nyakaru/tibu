import { HookContext } from '@feathersjs/feathers';
import Sequelize from 'sequelize';

export const attachAssociations = async (context: HookContext) => {
	const sequelize: Sequelize.Sequelize = context.app.get('sequelizeClient');
	const { users, patient_registrations } = sequelize.models;

	context.params.sequelize = {
		raw: false,
		include: [
			{
				model: users,
				as: 'doctor',
			},
			{
				model: patient_registrations,
				as: 'patient',
			},
		],
	};

	return context;
};
