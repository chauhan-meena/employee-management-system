const { Op } = require("sequelize");

const bcrypt =
  require("bcryptjs");

const User =
  require("../auth/user.model");

const redisClient =
  require("../../config/redis");

const {
  successResponse,
  errorResponse
} = require("../../utils/response");

exports.createEmployee = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      designation,
      mobileNumber,
      role
    } = req.body;

    const existingUser = await User.findOne({
      where: { email }
    });

    if (existingUser) {
      return errorResponse(
        res,
        "Email already exists",
        400
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const employee = await User.create({
      name,
      email,
      password: hashedPassword,
      designation,
      mobileNumber,
      role,
    });

    // await redisClient.del(
    //   "employees"
    // );

    return successResponse(
      res,
      "Employee created successfully",
      employee,
      201
    );

  } catch (error) {
    next(error);
  }

};

exports.getEmployees = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = ""
    } = req.query;

    // const cacheKey =
    //   `employees_${page}_${limit}_${search}`;

    // const cachedEmployees =
    //   await redisClient.get(
    //     cacheKey
    //   );

    // if (cachedEmployees) {

    //   return successResponse(
    //     res,
    //     "Employees fetched from cache",
    //     JSON.parse(cachedEmployees)
    //   );

    // }

    const offset = (page - 1) * limit;
    const whereClause = {

      role: {
        [Op.ne]: "admin"
      }

    };
    if (req.query.status) {
      whereClause.status = req.query.status;
    }

    if (req.query.role) {
      whereClause.role = req.query.role;
    }

    if (search) {
      whereClause[Op.or] = [
        {
          name: {
            [Op.like]: `%${search}%`
          }
        },
        {
          email: {
            [Op.like]: `%${search}%`
          }
        },
      ]
    };
    const employees = await User.findAndCountAll({
      where: whereClause,

      attributes: {
        exclude: ["password"]
      },

      limit: Number(limit),

      offset: Number(offset)

    });

    // await redisClient.set(
    //   cacheKey,
    //   JSON.stringify(employees)
    // );

    return successResponse(
      res,
      "Employees fetched successfully",
      {
        total: employees.count,
        pages: Math.ceil(employees.count / limit),
        currentPage: Number(page),
        employees: employees.rows
      }
    );

  } catch (error) {
    next(error);
  }

};

exports.getSingleEmployee = async (req, res, next) => {
  try {
    const employee = await User.findOne({
      where: {
        id: req.params.id,
        // role: "employee"
      },

      attributes: {
        exclude: ["password"]
      }
    });

    if (!employee) {
      return errorResponse(
        res,
        "Employee not found",
        404
      );
    }

    return successResponse(
      res,
      "Employee fetched successfully",
      employee
    );

  } catch (error) {
    next(error);
  }

};

exports.updateEmployee = async (req, res, next) => {
  try {

    const employee = await User.findOne({
      where: {
        id: req.params.id,
        // role: "employee"
      }
    });

    if (!employee) {
      return errorResponse(
        res,
        "Employee not found",
        404
      );

    }

    await employee.update(
      {
        name: req.body.name || employee.name,
        email: req.body.email || employee.email,
        designation: req.body.designation || employee.designation,
        mobileNumber: req.body.mobileNumber || employee.mobileNumber,
        status: req.body.status || employee.status
      }
    );

    return successResponse(
      res,
      "Employee updated successfully",
      employee
    );

  } catch (error) {
    next(error);
  }

};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const employee = await User.findOne({
      where: {
        id: req.params.id,
        // role: "employee"
      }
    });

    if (!employee) {
      return errorResponse(
        res,
        "Employee not found",
        404
      );
    }

    await employee.destroy();

    return successResponse(
      res,
      "Employee deleted successfully"
    );

  } catch (error) {
    next(error);
  }

};