'use strict';

module.exports = {

  async up(queryInterface, Sequelize) {

    await queryInterface.addColumn(
      'tasks',
      'dueDate',
      {
        type: Sequelize.DATEONLY,
        allowNull: false
      }
    );

    await queryInterface.addColumn(
      'tasks',
      'priority',
      {
        type: Sequelize.ENUM(
          "low",
          "medium",
          "high"
        ),
        allowNull: false
      }
    );

    await queryInterface.addColumn(
      'tasks',
      'assignedManager',
      {
        type: Sequelize.INTEGER,
        allowNull: false
      }
    );

  },

  async down(queryInterface) {

    // await queryInterface.removeColumn(
    //   'tasks',
    //   'dueDate'
    // );

    await queryInterface.removeColumn(
      'tasks',
      'priority'
    );

    await queryInterface.removeColumn(
      'tasks',
      'assignedManager'
    );

  }

};