
import jwt from "jsonwebtoken";
import Shahid from "../models/Shahid.js";

export const protectShahid = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied",
      });
    }

    const token = authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "shahid") {
      return res.status(403).json({
        success: false,
        message: "Forbidden",
      });
    }

    const shahid = await Shahid.findById(decoded.id);

    if (!shahid) {
      return res.status(401).json({
        success: false,
        message: "Account not found",
      });
    }

    req.shahid = shahid;
    next();
  } catch {
    res.status(401).json({
      success: false,
      message: "Invalid or expired session",
    });
  }
};
