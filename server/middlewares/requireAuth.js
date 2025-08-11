const jwt = require("jsonwebtoken");
const User = require("../models/users.model");
const appError = require("../utils/appError");

const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (!authHeader) {
    const error = appError.create("You must be logged in", 401);
    return next(error);
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.userId = decoded.id;
    next();
  } catch (err) {
    const error = appError.create("Invalid Token", 401);
    return next(error);
  }
};

module.exports = requireAuth;
