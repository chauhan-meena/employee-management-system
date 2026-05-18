const bcrypt = require("bcryptjs");
const User = require("../auth/user.model");

const generateToken = require("../../utils/generateToken");

const {
  successResponse,
  errorResponse
} = require("../../utils/response");

exports.register = async (req, res, next) => {

  try {

    const {
      name,
      email,
      password,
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

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    const token = generateToken(user);

    return successResponse(
      res,
      "User registered successfully",
      {
        token,
        user
      },
      201
    );

  } catch (error) {
    next(error);
  }

};

exports.login = async (req, res, next) => {

  try {

    const {
      email,
      password
    } = req.body;

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {

      return errorResponse(
        res,
        "Invalid credentials",
        400
      );

    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {

      return errorResponse(
        res,
        "Invalid credentials",
        400
      );

    }

    const token = generateToken(user);

    return successResponse(
      res,
      "Login successful",
      {
        token,
        user
      }
    );

  } catch (error) {
    next(error);
  }

};