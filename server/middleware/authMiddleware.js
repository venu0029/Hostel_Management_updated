import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import User from "../models/user.js";

const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");

      next();
    } catch (error) {
      console.error(error);
      res.status(401);
      throw new Error("Not authorized, token failed");
    }
  }

  if (!token) {
    res.status(401);
    throw new Error("Not authorized, no token");
  }
});

const admin = (req, res, next) => {
  if (req.user && (req.user.isAdmin || req.user.userType === "admin")) {
    next();
  } else {
    res.status(401);
    throw new Error("Not authorized as an admin");
  }
};

const staff = (req, res, next) => {
  if (req.user && (req.user.isStaff || req.user.userType === "repair_staff" || req.user.userType === "admin")) {
    next();
  } else {
    res.status(401);
    throw new Error("Not authorized as staff");
  }
};

const student = (req, res, next) => {
  if (req.user && (req.user.userType === "student" || req.user.userType === "admin")) {
    next();
  } else {
    res.status(401);
    throw new Error("Not authorized as student");
  }
};

const repairStaff = (req, res, next) => {
  if (req.user && (req.user.userType === "repair_staff" || req.user.userType === "admin")) {
    next();
  } else {
    res.status(401);
    throw new Error("Not authorized as repair staff");
  }
};

export { protect, admin, staff, student, repairStaff };
