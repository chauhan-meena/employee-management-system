const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");
const Project = require("./project.model");
const User = require("../auth/user.model");

const ProjectEmployee = sequelize.define(
    "project_employees",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        projectId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "projects",
                key: "id"
            }
        },
        employeeId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "users",
                key: "id"
            }
        },
        assignedBy: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "users",
                key: "id"
            }
        }
    },
    {
        indexes: [
            {
                unique: true,
                fields: [
                    "projectId",
                    "employeeId"
                ]
            }
        ]
    }
);

Project.belongsToMany(User, {
    through: ProjectEmployee,
    foreignKey: "projectId",
    as: "employees"
});

User.belongsToMany(Project, {
    through: ProjectEmployee,
    foreignKey: "employeeId",
});

ProjectEmployee.belongsTo(Project, {
    foreignKey: "projectId",
    as: "project"
});

ProjectEmployee.belongsTo(User, {
    foreignKey: "employeeId",
    as: "employee"
});

ProjectEmployee.belongsTo(User, {
    foreignKey: "assignedBy",
    as: "assigner"
});

module.exports = ProjectEmployee