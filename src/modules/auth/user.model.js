const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");

const User = sequelize.define("users", {
  name: {
    type: DataTypes.STRING
  },
  email: {
    type: DataTypes.STRING,
    unique: true
  },
  password: {
    type: DataTypes.STRING
  },
  designation: {
    type: DataTypes.STRING
  },
  mobileNumber: {
    type: DataTypes.STRING
  },
  role: {
    type: DataTypes.ENUM("admin", "manager", "employee"),
    defaultValue: "employee"
  },
  status: {
    type: DataTypes.ENUM("active", "inactive"),
    defaultValue: "active"
  }
});

module.exports = User;
