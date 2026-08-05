module.exports = {
	async up(queryInterface, Sequelize) {
		const transaction = await queryInterface.sequelize.transaction();

		try {
			const branchesTable = await queryInterface.describeTable(
				'branches',
			);

			if (branchesTable.branchType) {
				await queryInterface.changeColumn(
					'branches',
					'branchType',
					{
						type: Sequelize.STRING,
						allowNull: false,
						defaultValue: 'clinic',
					},
					{
						transaction,
					},
				);
			}

			await transaction.commit();
		} catch (err) {
			await transaction.rollback();
			throw err;
		}
	},

	async down(queryInterface, Sequelize) {
		const transaction = await queryInterface.sequelize.transaction();

		try {
			const branchesTable = await queryInterface.describeTable(
				'branches',
			);

			if (branchesTable.branchType) {
				await queryInterface.changeColumn(
					'branches',
					'branchType',
					{
						type: Sequelize.STRING,
						allowNull: true,
						defaultValue: 'clinic',
					},
					{
						transaction,
					},
				);
			}

			await transaction.commit();
		} catch (err) {
			await transaction.rollback();
			throw err;
		}
	},
};
