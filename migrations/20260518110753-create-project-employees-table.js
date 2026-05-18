
module.exports = {

  async up(queryInterface, Sequelize) {

    await queryInterface.createTable(
      'project_employees',
      {
        id: {
          type: Sequelize.INTEGER,
          autoIncrement: true,
          primaryKey: true,
          allowNull: false
        },

        projectId: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'projects',
            key: 'id'
          },
          onDelete: 'CASCADE',
          onUpdate: 'CASCADE'
        },

        employeeId: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'users',
            key: 'id'
          },
          onDelete: 'CASCADE',
          onUpdate: 'CASCADE'
        },


        assignedBy: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'users',
            key: 'id'
          },
          onDelete: 'CASCADE',
          onUpdate: 'CASCADE'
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

    await queryInterface.addIndex(
      'project_employees',
      ['projectId', 'employeeId'],
      {
        unique: true,
        name: 'project_employee_unique'
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('project_employees');
    await queryInterface.removeIndex('project_employees', 'project_employee_unique');
  }
};