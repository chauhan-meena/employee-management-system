const { DataTypes } =
  require("sequelize");

const sequelize =
  require("../../config/db");

const Project =
  require("../project/project.model");

const User =
  require("../auth/user.model");

const Task = sequelize.define(
  "tasks",
  {

    title: {
      type: DataTypes.STRING,
      allowNull: false
    },

    description: {
      type: DataTypes.TEXT
    },

    status: {
      type: DataTypes.ENUM(
        "pending",
        "in_progress",
        "completed"
      ),
      defaultValue: "pending"
    },

    priority: {
      type: DataTypes.ENUM(
        "low",
        "medium",
        "high"
      ),
      defaultValue: "medium"
    },

    dueDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    projectId: { type: DataTypes.INTEGER, allowNull: false },
    assignedEmployee: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    assignedManager: {
      type: DataTypes.INTEGER,
      allowNull: false
    }

  }
);
/*
|--------------------------------------------------------------------------
| PROJECT RELATION
|--------------------------------------------------------------------------
*/


Project.hasMany(Task, {
  foreignKey: "projectId"
});

Task.belongsTo(Project, {
  foreignKey: "projectId"
});

/*
|--------------------------------------------------------------------------
| EMPLOYEE RELATION
|--------------------------------------------------------------------------
*/

User.hasMany(Task, {
  foreignKey:
    "assignedEmployee"
});

Task.belongsTo(User, {

  foreignKey:
    "assignedEmployee",

  as: "employee"

});

/*
|--------------------------------------------------------------------------
| MANAGER RELATION
|--------------------------------------------------------------------------
*/

User.hasMany(Task, {
  foreignKey:
    "assignedManager"
});

Task.belongsTo(User, {

  foreignKey:
    "assignedManager",

  as: "manager"

});

module.exports = Task;