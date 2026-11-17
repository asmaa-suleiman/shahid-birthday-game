
import express from "express";

import {
  createSubmission,
  getSubmissions,
  approveSubmission,
  deleteSubmission,
} from "../controllers/submissionController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC: Guests submit birthday messages
router.post("/", createSubmission);

// PRIVATE: Admin only
router.get("/", protectAdmin, getSubmissions);

router.patch(
  "/:id/approve",
  protectAdmin,
  approveSubmission
);

router.delete(
  "/:id",
  protectAdmin,
  deleteSubmission
);

export default router;
