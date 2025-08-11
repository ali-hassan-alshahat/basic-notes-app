const asyncWrapper = require("../middlewares/asyncWrapper");
const appError = require("../utils/appError");
const User = require("../models/users.model");
const bcrypt = require("bcrypt");
const generateJWT = require("../utils/generateJWT");
const validator = require("validator");

const register = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;

  // Validate email
  if (!validator.isEmail(email)) {
    return next(appError.create("Invalid email format", 400));
  }

  // Validate password strength
  if (!validator.isStrongPassword(password)) {
    return next(
      appError.create(
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and symbol.",
        400,
      ),
    );
  }

  const oldUser = await User.findOne({ email });
  if (oldUser) {
    return next(appError.create("User already exists", 400));
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hashedPassword });

  const token = await generateJWT({ email, id: user._id });
  user.token = token;
  await user.save();

  res.status(201).json({
    status: "success",
    data: { user },
  });
});

const login = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(appError.create("Email and password are required", 400));
  }

  // Optional: validate email format
  if (!validator.isEmail(email)) {
    return next(appError.create("Invalid email format", 400));
  }

  const user = await User.findOne({ email });
  if (!user) {
    return next(appError.create("User not found", 404));
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (isMatch) {
    const token = await generateJWT({
      email: user.email,
      id: user._id,
    });

    return res.json({
      status: "success",
      data: { token },
    });
  } else {
    return next(appError.create("Invalid credentials", 401));
  }
});

module.exports = {
  register,
  login,
};
