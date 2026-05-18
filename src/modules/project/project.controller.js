const { Op } = require("sequelize");

const Project =
  require("./project.model");

const {
  successResponse,
  errorResponse
} = require("../../utils/response");
const ProjectEmployee = require("./projectEmployee.model");

exports.createProject = async (req, res, next) => {

  try {
    // validate ids of manager
    if (!req.body.managerId) {
      return errorResponse(
        res,
        "Manager ID is required",
        400
      );
    }

    const project = await Project.create(req.body);

    return successResponse(
      res,
      "Project created successfully",
      project,
      201
    );

  } catch (error) {
    return errorResponse(
      res,
      `Failed to create project: ${error.message}`,
      500
    );
  }
};
//assign employee to project
exports.assignEmployeeToProject = async (req, res, next) => {
  try {
    const { employeeId, projectId } = req.body;
    console.log("============", req.body, "============", employeeId, projectId);

    // validate projectId and employeeId
    if (!employeeId || !projectId) {
      return errorResponse(
        res,
        "Employee ID and Project ID are required",
        400
      );
    }
    const project = await Project.findOne({
      where: {
        id: projectId
      }
    });

    if (!project) {
      return errorResponse(
        res,
        "Project not found",
        404
      );
    }
    // check if employee is already assigned to project
    const existingAssignment = await ProjectEmployee.findOne({
      where: {
        projectId: projectId,
        employeeId
      }
    });

    if (existingAssignment) {
      return errorResponse(
        res,
        "Employee is already assigned to this project",
        400
      );
    }
    const projectEmployee = await ProjectEmployee.create({
      projectId: projectId,
      employeeId,
      assignedBy: req.user.id
    });

    return successResponse(
      res,
      "Employee assigned to project successfully",
      projectEmployee,
      201
    );

  } catch (error) {
    next(error);
  }
};

//removes employee from project
exports.removeEmployeeFromProject = async (req, res, next) => {
  try {
    const { id, employeeId } = req.params;

    const project = await Project.findByPk(id);

    if (!project) {
      return errorResponse(
        res,
        "Project not found",
        404
      );
    }

    const assignment = await ProjectEmployee.findOne({
      where: {
        projectId: id,
        employeeId
      }
    });

    if (!assignment) {
      return errorResponse(
        res,
        "Employee is not assigned to this project",
        400
      );
    }

    await assignment.destroy();

    return successResponse(
      res,
      "Employee removed from project successfully"
    );

  } catch (error) {
    next(error);
  }
};
exports.getProjects = async (req, res, next) => {

  try {

    const {
      page = 1,
      limit = 10,
      search = "",
      status
    } = req.query;

    const offset = (page - 1) * limit;

    const whereClause = {};

    if (search) {
      whereClause.name = {
        [Op.like]: `%${search}%`
      };

    }

    if (status) {
      whereClause.status = status;
    }

    const projects = await Project.findAndCountAll({
      where: whereClause,
      limit: Number(limit),
      offset: Number(offset)
    });

    return successResponse(
      res,
      "Projects fetched successfully",
      {
        total: projects.count,
        pages: Math.ceil(projects.count / limit),
        currentPage: Number(page),
        projects: projects.rows
      }
    );

  } catch (error) {
    next(error);
  }

};
//getProjectEmployees
exports.getProjectEmployees = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id, {
      include: [
        {
          model: ProjectEmployee,
          as: "employees",
          include: [
            {
              model: User,
              as: "employee",
              attributes: ["id", "name", "email"]
            },
            {
              model: User,
              as: "assigner",
              attributes: ["id", "name", "email"]
            }
          ]
        }
      ]
    });

    if (!project) {
      return errorResponse(
        res,
        "Project not found",
        404
      );
    }

    return successResponse(
      res,
      "Project employees fetched successfully",
      project.employees
    );

  } catch (error) {
    next(error);
  }

};
exports.getSingleProject = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id, {
      include: [
        {
          model: ProjectEmployee,
          as: "employees",
          include: [
            {
              model: User,
              as: "employee",
              attributes: ["id", "name", "email"]
            }
          ]
        }
      ]
    });

    return successResponse(
      res,
      "Project fetched successfully",
      project
    );

  } catch (error) {
    next(error);
  }

};

exports.updateProject = async (req, res, next) => {

  try {
    const project = await Project.findByPk(req.params.id);

    if (!project) {

      return errorResponse(
        res,
        "Project not found",
        404
      );
    }

    await project.update(req.body);

    return successResponse(
      res,
      "Project updated successfully",
      project
    );

  } catch (error) {
    next(error);
  }

};

exports.deleteProject = async (req, res, next) => {

  try {

    const project = await Project.findByPk(req.params.id);

    if (!project) {
      return errorResponse(
        res,
        "Project not found",
        404
      );
    }

    await project.destroy();

    return successResponse(
      res,
      "Project deleted successfully"
    );

  } catch (error) {
    next(error);
  }
};