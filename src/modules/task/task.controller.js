const { Op } = require("sequelize");

const Task = require("./task.model");
const Project = require("../project/project.model");
const User = require("../auth/user.model");
const Hierarchy = require("../hierarchy/hierarchy.model");
const {
  successResponse,
  errorResponse
} = require("../../utils//response");
const ProjectEmployee = require("../project/projectEmployee.model");

exports.createTask = async (req, res, next) => {

  try {

    const {
      title,
      description,
      projectId,
      assignedEmployee,
      priority,
      dueDate
    } = req.body;

    const project = await Project.findByPk(projectId);

    if (!project) {
      return errorResponse(
        res,
        "Project not found",
        404
      );
    }
    const projectMember = await ProjectEmployee.findOne({
      where: {
        projectId,
        employeeId: assignedEmployee
      }
    });

    if (!projectMember) {
      return errorResponse(
        res,
        "Employee not assigned to this project",
        400
      );
    }
    const employee = await User.findByPk(assignedEmployee);

    if (!employee) {

      return errorResponse(
        res,
        "Employee not found",
        404
      );

    }

    const task = await Task.create({
      title,
      description,
      projectId,
      assignedEmployee,
      assignedManager: req.user.id,
      priority,
      dueDate
    });

    /*
      SOCKET EVENT
      Notify employee instantly
    */

    global.io.to(assignedEmployee.toString())
      .emit("taskAssigned",
        {
          message: "New task assigned",
          task
        }
      );

    return successResponse(
      res,
      "Task created successfully",
      task,
      201
    );

  } catch (error) {
    // next(error);
    return errorResponse(
      res,
      `${error.message}`,
      500
    );
  }
};

exports.getTasks = async (req, res, next) => {

  try {
    const {
      page = 1,
      limit = 10,
      status,
      priority,
      search = ""
    } = req.query;

    const offset = (page - 1) * limit;

    const whereClause = {};

    if (status) {
      whereClause.status = status;
    }

    if (priority) {
      whereClause.priority = priority;
    }

    if (search) {
      whereClause.title = {
        [Op.like]:
          `%${search}%`
      };
    }

    const tasks = await Task.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: "employee",
          attributes: [
            "id",
            "name",
            "email"
          ]
        },
        {
          model: Project
        }
      ],
      limit: Number(limit),
      offset: Number(offset)
    });

    return successResponse(
      res,
      "Tasks fetched successfully",
      {}
    );

  } catch (error) {
    next(error);
  }

};

exports.getSingleTask = async (req, res, next) => {

  try {
    const task = await Task.findByPk(req.params.id,
      {
        include: [
          {
            model: User,
            as: "employee"
          },
          {
            model: Project
          }
        ]
      }
    );

    if (!task) {
      return errorResponse(
        res,
        "Task not found",
        404
      );

    }

    return successResponse(
      res,
      "Task fetched successfully",
      task
    );

  } catch (error) {
    next(error);
  }

};

// exports.updateTaskStatus = async (req, res, next) => {

//   try {

//     const task = await Task.findByPk(req.params.id);

//     if (!task) {
//       return errorResponse(
//         res,
//         "Task not found",
//         404
//       );

//     }
//     console.log("------------------", task.assignedEmployee, req.user.id);
//     if (task.assignedEmployee !== req.user.id) {
//       return errorResponse(
//         res,
//         "You can only update your own tasks",
//         403
//       );
//     }
//     await task.update({ status: req.body.status });

//     /*
//       FIND ALL MANAGERS
//       OF EMPLOYEE
//     */

//     const managers = await Hierarchy.findAll({
//       where: {
//         employeeId: task.assignedEmployee
//       }
//     });
//     console.log("------------------", managers);
//     /*
//       NOTIFY ALL MANAGERS
//     */

//     managers.forEach(manager => {
//       global.io.to(manager.managerId.toString())
//         .emit("taskUpdated",
//           {
//             message: "Task updated by employee",
//             task
//           }
//         );

//     });

//     return successResponse(
//       res,
//       "Task updated successfully",
//       task
//     );

//   } catch (error) {
//     // next(error);
//     console.log("------------------", error);
//     return errorResponse(
//       res,
//       `${error.message}`,
//       500
//     );
//   }

// };

exports.deleteTask = async (req, res, next) => {

  try {

    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return errorResponse(
        res,
        "Task not found",
        404
      );

    }

    await task.destroy();

    return successResponse(
      res,
      "Task deleted successfully"
    );

  } catch (error) {
    next(error);
  }

};

exports.getManagerTeamTasks = async (req, res, next) => {

  try {

    const tasks = await Task.findAll({
      where: { assignedManager: req.user.id },
      include: [
        {
          model: User,
          as: "employee",
          attributes: [
            "id",
            "name",
            "email"
          ]
        },

        {
          model: Project
        }

      ]
    });

    return successResponse(
      res,
      "Team tasks fetched successfully",
      tasks
    );

  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) {
      return errorResponse(
        res,
        "Task not found",
        404
      );
    }
    // console.log("------------------", task.assignedEmployee, req.user.id);
    if (req.user.role === "employee") {
      if (task.assignedEmployee !== req.user.id) {
        return errorResponse(
          res,
          "You can only update your own tasks",
          403
        );
      }

      const allowedFields = {
        status: req.body.status,
        description: req.body.description
      };

      await task.update(allowedFields);

      const managers = await Hierarchy.findAll({
        where: {
          employeeId: task.assignedEmployee
        }
      });
      managers.forEach(manager => {
        global.io.to(manager.managerId.toString())
          .emit("taskUpdated",
            {
              message: "Task updated by employee",
              task
            }
          );
      });

      return successResponse(
        res,
        "Task updated successfully",
        task
      );
    }

    if (req.user.role === "admin" || req.user.role === "manager") {
      if (req.body.projectId && req.body.assignedEmployee) {

        const projectMember = await ProjectEmployee.findOne({
          where: {
            projectId: req.body.projectId,
            employeeId: req.body.assignedEmployee
          }
        });

        if (!projectMember) {
          return errorResponse(
            res,
            "Employee not assigned to project",
            400
          );
        }
      }

      await task.update(req.body);

      // global.io.to(task.assignedEmployee.toString())
      //   .emit("taskAssigned",
      //     {
      //       message: "Task updated by manager",
      //       task
      //     }
      //   );

      return successResponse(
        res,
        "Task updated successfully",
        task
      );
    }
    return errorResponse(
      res,
      "Unauthorized",
      403
    );
  } catch (error) {
    return errorResponse(
      res,
      `${error.message}`,
      500
    );
  }
};
