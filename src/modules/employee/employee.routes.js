const router = require("express").Router();

const controller =
  require("./employee.controller");

const auth =
  require("../../middleware/auth.middleware");

const role =
  require("../../middleware/role.middleware");

const validate =
  require("../../middleware/validate.middleware");

const {
  createEmployeeSchema
} = require("../../validations/employee.validation");

router.post(
  "/",
  auth,
  role("admin", "manager"),
  validate(createEmployeeSchema),
  controller.createEmployee
);

router.get(
  "/",
  auth,
  role("admin", "manager"),
  controller.getEmployees
);

router.get(
  "/:id",
  auth,
  role("admin", "manager"),
  controller.getSingleEmployee
);

router.put(
  "/:id",
  auth,
  role("admin", "manager"),
  controller.updateEmployee
);

router.delete(
  "/:id",
  auth,
  role("admin"),
  controller.deleteEmployee
);

module.exports = router;