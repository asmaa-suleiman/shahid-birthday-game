
import express from "express";
import {
  loginShahid,
  getApprovedSubmissions,
} from "../controllers/shahidController.js";
import { protectShahid } from "../middleware/shahidMiddleware.js";

const router = express.Router();

router.post("/login", loginShahid);

router.get(
  "/submissions",
  protectShahid,
  getApprovedSubmissions
);

export default router;
