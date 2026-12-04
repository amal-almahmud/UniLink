import express from "express";

import {
  createOpportunity,
  getOpportunities,
  getMyOpportunities,
  getOpportunityById,
  updateOpportunity,
  deleteOpportunity,
  withdrawOpportunity,
} from "../controllers/opportunityController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getOpportunities);

router.get("/mine", protect, getMyOpportunities);

router.get("/:id", protect, getOpportunityById);

router.post("/", protect, createOpportunity);

router.put("/:id", protect, updateOpportunity);

router.delete("/:id", protect, deleteOpportunity);

router.patch("/:id/withdraw", protect, withdrawOpportunity);

export default router;