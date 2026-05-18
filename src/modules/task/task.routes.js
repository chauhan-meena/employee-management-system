const router = require("express").Router();

const controller =
  require("./task.controller");

const auth =
  require("../../middleware/auth.middleware");

const role =
  require("../../middleware/role.middleware");

const validate =
  require("../../middleware/validate.middleware");

const {
  createTaskSchema,
  updateTaskSchema
} = require("../../validations/task.validation");

router.post(
  "/",
  auth,
  role("admin", "manager"),
  validate(createTaskSchema),
  controller.createTask
);

router.get(
  "/",
  auth,
  role("admin", "manager", "employee"),
  controller.getTasks
);

router.get(
  "/:id",
  auth,
  role("admin", "manager", "employee"),
  controller.getSingleTask
);

// router.put(
//   "/:id/status",
//   auth,
//   role("employee", "manager"),
//   validate(updateTaskSchema),
//   controller.updateTaskStatus
// );

router.delete(
  "/:id",
  auth,
  role("admin", "manager"),
  controller.deleteTask
);

router.get(
  "/manager/team",
  auth,
  role("manager"),
  controller.getManagerTeamTasks
);

router.put(
  "/:id",
  auth,
  role("employee", "manager", "admin"),
  validate(updateTaskSchema),
  controller.updateTask
);
module.exports = router;