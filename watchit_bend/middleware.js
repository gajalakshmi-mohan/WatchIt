import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import router from "./user_register";

function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split("")[1];
  if (!token) {
    return res.status(403).json({
      message: "Access denied",
    });
  }

  jwt.verify(token, "1234", (err, user) => {
    if (err) {
      return res.status(403).json({
        message: "Invalid token",
      });
    }
    next();
  });
}

export default verifyToken;
