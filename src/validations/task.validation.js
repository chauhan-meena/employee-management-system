const Joi = require("joi");

exports.createTaskSchema =
  Joi.object({

    title: Joi.string()
      .required(),

    description: Joi.string()
      .allow(""),

    projectId: Joi.number()
      .required(),

    assignedEmployee: Joi.number()
      .required(),

    priority: Joi.string()
      .valid(
        "low",
        "medium",
        "high"
      ),
    dueDate: Joi.date()
      .required()

  });

exports.updateTaskSchema =
  Joi.object({

    title: Joi.string(),

    description: Joi.string()
      .allow(""),
    assignedEmployee: Joi.number(),

    priority: Joi.string()
      .valid(
        "low",
        "medium",
        "high"
      ),
    dueDate: Joi.date(),
    status: Joi.string()
      .valid(
        "pending",
        "in_progress",
        "completed"
      ),
    projectId: Joi.number()
      .required(),
    assignedEmployee: Joi.number(),
    assignedManager: Joi.number(),
  });