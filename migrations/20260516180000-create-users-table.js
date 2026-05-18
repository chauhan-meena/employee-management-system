'use strict';

module.exports = {

  async up(queryInterface, Sequelize) {

    await queryInterface.createTable(
      'users',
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

        email: {
          type: Sequelize.STRING,
          unique: true
        },

        password: {
          type: Sequelize.STRING
        },

        role: {
          type: Sequelize.ENUM(
            'admin',
            'manager',
            'employee'
          )
        },

        designation: {
          type: Sequelize.STRING

        },
        mobileNumber: {
          type: Sequelize.STRING
        },
        status: {
          type: Sequelize.ENUM(
            'active',
            'inactive'
          ),
          defaultValue: 'active'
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

  async down(queryInterface) {

    await queryInterface.dropTable('users');

  }

};