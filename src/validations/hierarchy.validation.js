const Joi = require("joi");

exports.assignManagerSchema =
  Joi.object({

    employeeId: Joi.number()
      .required(),

    managerId: Joi.number()
      .required(),

    level: Joi.number()
      .required()

});