const { DataTypes } =
  require("sequelize");

const sequelize =
  require("../../config/db");

const User =
  require("../auth/user.model");

const Hierarchy = sequelize.define(
  "Hierarchy",

  {
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    managerId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    level: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    tableName:
      "hierarchies"
  }
);

/*
|--------------------------------------------------------------------------
| SELF REFERENCING MANY TO MANY
|--------------------------------------------------------------------------
*/

User.belongsToMany(User, {

  through: Hierarchy,

  as: "Managers",

  foreignKey:
    "employeeId",

  otherKey:
    "managerId"

});

User.belongsToMany(User, {

  through: Hierarchy,

  as: "Employees",

  foreignKey:
    "managerId",

  otherKey:
    "employeeId"

});

module.exports =
  Hierarchy;