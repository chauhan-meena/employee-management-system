'use strict';

module.exports = {

  async up(queryInterface, Sequelize) {

    await queryInterface.addColumn(
      'hierarchies',
      'level',
      {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.removeColumn(
      'hierarchies',
      'level'
    );
  }
};