const Joi = require("joi");
const roleMiddleware = require("../middleware/role.middleware");

exports.createEmployeeSchema =
  Joi.object({

    name: Joi.string()
      .required(),

    email: Joi.string()
      .email()
      .required(),

    password: Joi.string()
      .min(6)
      .required(),

    designation: Joi.string()
      .required(),

    mobileNumber: Joi.string()
      .optional(),

    role: Joi.string()
      .valid("employee", "manager")
      .required()

  });