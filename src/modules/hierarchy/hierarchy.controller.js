const Hierarchy =
  require("./hierarchy.model");

const User =
  require("../auth/user.model");

const {
  successResponse,
  errorResponse
} = require("../../utils/response");

exports.assignManager = async (req, res, next) => {
  try {
    const {
      employeeId,
      managerId,
      level
    } = req.body;

    if (employeeId === managerId) {
      return errorResponse(
        res,
        "Employee and manager cannot be same",
        400
      );
    }

    const employee = await User.findByPk(employeeId);
    const manager = await User.findByPk(managerId);

    if (!employee || !manager) {
      return errorResponse(
        res,
        "User not found",
        404
      );
    }
    // check if employee already has a manager at the same level
    const existingMapping = await Hierarchy.findOne({
      where: {
        employeeId,
        level
      }
    });
    if (existingMapping) {
      return errorResponse(
        res,
        "Employee already has a manager at this level",
        400
      );
    }
    const mapping = await Hierarchy.create({
      employeeId,
      managerId,
      level
    });



    return successResponse(
      res,
      "Manager assigned successfully",
      mapping,
      201
    );
  } catch (error) {
    next(error);
  }
};

exports.getEmployeeHierarchy = async (req, res, next) => {
  try {
    const hierarchy = await Hierarchy.findAll({
      where: {
        employeeId: req.params.employeeId
      },

      include: [
        {
          model: User,
          as: "manager"
        }
      ],
      order: [["level", "ASC"]]
    });

    return successResponse(
      res,
      "Hierarchy fetched successfully",
      hierarchy
    );
  } catch (error) {
    next(error);
  }
};

exports.getManagerTeamMembers = async (req, res, next) => {
  try {
    const teamMembers = await Hierarchy.findAll({
      where: {
        managerId: req.params.managerId
      },
      include: [
        {
          model: User,
          as: "employee"
        }
      ]
    });

    return successResponse(
      res,
      "Team members fetched successfully",
      teamMembers
    );
  } catch (error) {
    next(error);
  }
};