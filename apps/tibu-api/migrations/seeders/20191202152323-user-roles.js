module.exports = {
	up: async (queryInterface) => {
		const defaultOrganisation = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			`SELECT id from organisations WHERE name='Default'`,
		);

		if (defaultOrganisation[0][0] == null) {
			await queryInterface.bulkInsert(
				'organisations',
				[
					{
						name: 'Default',
						description: 'main tibu organisation',
						type: 'default',
						email: 'test@mail.com',
						createdAt: new Date(),
						updatedAt: new Date(),
					},
				],
				{},
			);
		}

		const defaultBranch = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			`SELECT id from branches WHERE name='Default_Branch'`,
		);

		if (defaultBranch[0][0] == null) {
			await queryInterface.bulkInsert(
				'branches',
				[
					{
						name: 'Default_Branch',
						branchType: 'hospital',
						currency: 'KES',
						country: 'kenya',
						countryShortName: 'KE',
						region: 'nairobi',
						branchOwnerId: 1,
						createdAt: new Date(),
						updatedAt: new Date(),
					},
				],
				{},
			);
		}

		await queryInterface.bulkInsert(
			'permissions',
			[
				// Super
				{
					name: 'Is Super',
					permission: 'isSuper',
					risk: 5,
					role: 'super',
					createdAt: new Date(),
					updatedAt: new Date(),
				},
				// Admin
				{
					name: 'Is Admin',
					permission: 'isAdmin',
					risk: 4,
					role: 'admin',
					createdAt: new Date(),
					updatedAt: new Date(),
				},
				// Finance
				{
					name: 'Is Finance',
					permission: 'isFinance',
					risk: 3,
					role: 'finance',
					createdAt: new Date(),
					updatedAt: new Date(),
				},
				// Doctor
				{
					name: 'Is Doctor',
					permission: 'isDoctor',
					risk: 3,
					role: 'doctor',
					createdAt: new Date(),
					updatedAt: new Date(),
				},
				// Nurse
				{
					name: 'Is Nurse',
					permission: 'isNurse',
					risk: 3,
					role: 'nurse',
					createdAt: new Date(),
					updatedAt: new Date(),
				},
				// Branch Admin
				{
					name: 'Is Branch Admin',
					permission: 'isBranchAdmin',
					risk: 4,
					role: 'branchAdmin',
					createdAt: new Date(),
					updatedAt: new Date(),
				},
			],
			{},
		);

		const superPermissions = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from permissions WHERE role = 'super'",
		);

		const adminUser = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from users WHERE email = 'super@tibu.com'",
		);

		if (adminUser[0][0] == null) {
			await queryInterface.bulkInsert(
				'users',
				[
					{
						firstName: 'John',
						lastName: 'Doe',
						email: 'super@tibu.com',
						password:
							'$2a$10$OSB8wMeR/nG5e6lPBj3MeeAQGEMphR1ULremHXxdS6I2wKtSPNSZq',
						// password - kal-el
						myOrganisationId: 1,
						myBranchId: 1,
						contactNumber: '+254713456789',
						createdAt: new Date(),
						updatedAt: new Date(),
					},
				],
				{},
			);

			const adminUserRetry = await queryInterface.sequelize.query(
				// eslint-disable-next-line quotes
				"SELECT id from users WHERE email = 'super@tibu.com'",
			);

			if (adminUserRetry[0][0] != null) {
				const data = superPermissions[0].map((n) => ({
					permissionId: n.id,
					userId: adminUserRetry[0][0].id,
					createdAt: new Date(),
					updatedAt: new Date(),
				}));

				await queryInterface.bulkInsert('user_permissions', data, {});
			}
		}

		const adminPermissions = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from permissions WHERE role = 'admin'",
		);

		let epcAdminUser = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from users WHERE email = 'admin@tibu.com'",
		);

		if (epcAdminUser[0][0] == null) {
			await queryInterface.bulkInsert(
				'users',
				[
					{
						firstName: 'admin',
						lastName: 'tibu',
						email: 'admin@tibu.com',
						password:
							'$2a$10$OSB8wMeR/nG5e6lPBj3MeeAQGEMphR1ULremHXxdS6I2wKtSPNSZq',
						// password - kal-el
						contactNumber: '+254713456789',
						myOrganisationId: 1,
						myBranchId: 1,
						createdAt: new Date(),
						updatedAt: new Date(),
					},
				],
				{},
			);

			epcAdminUser = await queryInterface.sequelize.query(
				// eslint-disable-next-line quotes
				"SELECT id from users WHERE email = 'admin@tibu.com'",
			);

			if (epcAdminUser[0][0] != null) {
				const data = adminPermissions[0].map((n) => ({
					permissionId: n.id,
					userId: epcAdminUser[0][0].id,
					createdAt: new Date(),
					updatedAt: new Date(),
				}));

				await queryInterface.bulkInsert('user_permissions', data, {});
			}
		}

		const financePermissions = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from permissions WHERE role = 'finance'",
		);

		let financeUser = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from users WHERE email = 'finance@tibu.com'",
		);

		if (financeUser[0][0] == null) {
			await queryInterface.bulkInsert(
				'users',
				[
					{
						firstName: 'finance',
						lastName: 'finance',
						email: 'finance@tibu.com',
						password:
							'$2a$10$OSB8wMeR/nG5e6lPBj3MeeAQGEMphR1ULremHXxdS6I2wKtSPNSZq',
						// password - kal-el
						contactNumber: '+254713456789',
						myOrganisationId: 1,
						myBranchId: 1,
						createdAt: new Date(),
						updatedAt: new Date(),
					},
				],
				{},
			);

			financeUser = await queryInterface.sequelize.query(
				// eslint-disable-next-line quotes
				"SELECT id from users WHERE email = 'finance@tibu.com'",
			);

			if (financeUser[0][0] != null) {
				const data = financePermissions[0].map((n) => ({
					permissionId: n.id,
					userId: financeUser[0][0].id,
					createdAt: new Date(),
					updatedAt: new Date(),
				}));

				await queryInterface.bulkInsert('user_permissions', data, {});
			}
		}

		const docPermissions = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from permissions WHERE role = 'doctor'",
		);

		let docUser = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from users WHERE email = 'doctor@tibu.com'",
		);

		if (docUser[0][0] == null) {
			await queryInterface.bulkInsert(
				'users',
				[
					{
						firstName: 'doc',
						lastName: 'tibu',
						email: 'doctor@tibu.com',
						password:
							'$2a$10$OSB8wMeR/nG5e6lPBj3MeeAQGEMphR1ULremHXxdS6I2wKtSPNSZq',
						// password - kal-el
						contactNumber: '+254713456789',
						myOrganisationId: 1,
						myBranchId: 1,
						createdAt: new Date(),
						updatedAt: new Date(),
					},
				],
				{},
			);

			docUser = await queryInterface.sequelize.query(
				// eslint-disable-next-line quotes
				"SELECT id from users WHERE email = 'doctor@tibu.com'",
			);

			if (docUser[0][0] != null) {
				const data = docPermissions[0].map((n) => ({
					permissionId: n.id,
					userId: docUser[0][0].id,
					createdAt: new Date(),
					updatedAt: new Date(),
				}));

				await queryInterface.bulkInsert('user_permissions', data, {});
			}
		}

		const nursePermissions = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from permissions WHERE role = 'nurse'",
		);

		let nurseUser = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from users WHERE email = 'nurse@tibu.com'",
		);

		if (nurseUser[0][0] == null) {
			await queryInterface.bulkInsert(
				'users',
				[
					{
						firstName: 'nurse',
						lastName: 'tibu',
						email: 'nurse@tibu.com',
						password:
							'$2a$10$OSB8wMeR/nG5e6lPBj3MeeAQGEMphR1ULremHXxdS6I2wKtSPNSZq',
						// password - kal-el
						contactNumber: '+254713456789',
						myOrganisationId: 1,
						myBranchId: 1,
						createdAt: new Date(),
						updatedAt: new Date(),
					},
				],
				{},
			);

			nurseUser = await queryInterface.sequelize.query(
				// eslint-disable-next-line quotes
				"SELECT id from users WHERE email = 'nurse@tibu.com'",
			);

			if (nurseUser[0][0] != null) {
				const data = nursePermissions[0].map((n) => ({
					permissionId: n.id,
					userId: nurseUser[0][0].id,
					createdAt: new Date(),
					updatedAt: new Date(),
				}));

				await queryInterface.bulkInsert('user_permissions', data, {});
			}
		}
		const branchAdminPermissions = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from permissions WHERE role = 'branchAdmin'",
		);

		let branchAdminUser = await queryInterface.sequelize.query(
			// eslint-disable-next-line quotes
			"SELECT id from users WHERE email = 'branchAmin@tibu.com'",
		);

		if (branchAdminUser[0][0] == null) {
			await queryInterface.bulkInsert(
				'users',
				[
					{
						firstName: 'branch',
						lastName: 'admin',
						email: 'branchAdmin@tibu.com',
						password:
							'$2a$10$OSB8wMeR/nG5e6lPBj3MeeAQGEMphR1ULremHXxdS6I2wKtSPNSZq',
						// password - kal-el
						contactNumber: '+254713456789',
						myOrganisationId: 1,
						myBranchId: 1,
						createdAt: new Date(),
						updatedAt: new Date(),
					},
				],
				{},
			);

			branchAdminUser = await queryInterface.sequelize.query(
				// eslint-disable-next-line quotes
				"SELECT id from users WHERE email = 'branchAmin@tibu.com'",
			);

			if (branchAdminUser[0][0] != null) {
				const data = branchAdminPermissions[0].map((n) => ({
					permissionId: n.id,
					userId: nurseUser[0][0].id,
					createdAt: new Date(),
					updatedAt: new Date(),
				}));

				await queryInterface.bulkInsert('user_permissions', data, {});
			}
		}
	},

	down: async (queryInterface) => {
		await queryInterface.bulkDelete('permissions', null, {});
		await queryInterface.bulkDelete('user_permissions', null, {});
		await queryInterface.bulkDelete('users', null, {});
		await queryInterface.bulkDelete('organisations', null, {});
	},
};
