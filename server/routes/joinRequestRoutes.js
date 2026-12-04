import express from "express";

import {
  createJoinRequest,
  getMyJoinRequests,
} from "../controllers/joinRequestController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createJoinRequest);
router.get("/me", protect, getMyJoinRequests);

export default router;