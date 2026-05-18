'use strict';

module.exports = {

  async up(queryInterface, Sequelize) {

    await queryInterface.createTable(
      'tasks',
      {

        id: {
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER
        },

        title: {
          type: Sequelize.STRING
        },

        description: {
          type: Sequelize.TEXT
        },

        status: {
          type: Sequelize.ENUM(
            'pending',
            'in_progress',
            'completed'
          ),
          defaultValue: 'pending'
        },

        assignedEmployee: {
          type: Sequelize.INTEGER,
          references: {
            model: 'users',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL'
        },

        projectId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'projects',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL'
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
    );

  },

  async down(queryInterface, Sequelize) {

    await queryInterface.dropTable('tasks');

  }
};