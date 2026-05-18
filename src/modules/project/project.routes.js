const router = require("express").Router();
const controller = require("./project.controller");
const auth = require("../../middleware/auth.middleware");
const role = require("../../middleware/role.middleware");
const validate = require("../../middleware/validate.middleware");
const {
  createProjectSchema
} = require("../../validations/project.validation");

router.post(
  "/",
  auth,
  role("admin", "manager"),
  validate(createProjectSchema),
  controller.createProject
);
//assign employee to project
router.post(
  "/assign-employee",
  auth,
  role("admin", "manager"),
  controller.assignEmployeeToProject
);

//removes employee from project
router.delete(
  "/:id/employees/:employeeId",
  auth,
  role("admin", "manager"),
  controller.removeEmployeeFromProject
);
router.get(
  "/",
  auth,
  role("admin", "manager",),
  controller.getProjects
);

router.get(
  "/:id",
  auth,
  role("admin", "manager",),
  controller.getSingleProject
);
// get employees assigned to project
router.get(
  "/:id/employees",
  auth,
  role("admin", "manager"),
  controller.getProjectEmployees
);
router.put(
  "/:id",
  auth,
  role("admin", "manager"),
  controller.updateProject
);

router.delete(
  "/:id",
  auth,
  role("admin"),
  controller.deleteProject
);

module.exports = router;