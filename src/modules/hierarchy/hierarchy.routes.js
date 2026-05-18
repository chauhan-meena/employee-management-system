const router = require("express").Router();

const controller =
  require("./hierarchy.controller");

const auth =
  require("../../middleware/auth.middleware");

const role =
  require("../../middleware/role.middleware");

const validate =
  require("../../middleware/validate.middleware");

const {
  assignManagerSchema
} = require("../../validations/hierarchy.validation");

router.post(
  "/assign-manager",
  auth,
  role("admin"),
  validate(assignManagerSchema),
  controller.assignManager
);

router.get(
  "/employee/:employeeId",
  auth,
  controller.getEmployeeHierarchy
);

router.get(
  "/manager/:managerId",
  auth,
  controller.getManagerTeamMembers
);

module.exports = router;