'use strict';

module.exports = {

  async up(queryInterface, Sequelize) {

    await queryInterface.createTable(
      'projects',
      {

        id: {
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER
        },

        name: {
          type: Sequelize.STRING
        },

        description: {
          type: Sequelize.TEXT
        },
        status: {
          type: Sequelize.ENUM(
            'active',
            'completed',
            'on_hold'
          ),
          defaultValue: 'active'
        },

        startDate: {
          type: Sequelize.DATE
        },

        endDate: {
          type: Sequelize.DATE
        },
        managerId: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'users',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },

        createdAt: {
          allowNull: false,
          type: Sequelize.DATE
        },

        updatedAt: {
          allowNull: false,
          type: Sequelize.DATE
        }

      }
    )
  },
  async down(queryInterface, Sequelize) {

    await queryInterface.dropTable('projects');

  }

};