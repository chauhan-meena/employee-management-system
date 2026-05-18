const { DataTypes } =
  require("sequelize");

const sequelize =
  require("../../config/db");

const User =
  require("../auth/user.model");

const Project =
  sequelize.define(
    "projects",
    {

      name: {
        type: DataTypes.STRING,
        allowNull: false
      },

      description: {
        type: DataTypes.TEXT
      },

      status: {
        type: DataTypes.ENUM(
          "active",
          "completed",
          "on_hold"
        ),
        defaultValue: "active"
      },

      startDate: {
        type: DataTypes.DATEONLY
      },

      endDate: {
        type: DataTypes.DATEONLY
      },

      managerId: {
        type: DataTypes.INTEGER,
        allowNull: false
      }
    }
  );

/*
|--------------------------------------------------------------------------
| PROJECT MANAGER
|--------------------------------------------------------------------------
*/
User.hasMany(Project, {
  foreignKey: "managerId"
});

Project.belongsTo(User, {
  foreignKey: "managerId",
  as: "manager"
});

module.exports =
  Project;