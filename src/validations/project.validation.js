const Joi = require("joi");

exports.createProjectSchema =
  Joi.object({
    name: Joi.string().required(),
    description: Joi.string().allow(""),
    status: Joi.string()
      .valid(
        "active",
        "completed",
        "on_hold"
      ),
    managerId:Joi.number(),
    startDate: Joi.date(),
    endDate: Joi.date()
  });