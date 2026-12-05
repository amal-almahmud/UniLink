import express from "express";

import {
  createTeamOpportunity,
  getMyTeamOpportunities,
  getPublishedTeamOpportunities,
  updateTeamOpportunity,
  withdrawTeamOpportunity,
  deleteTeamOpportunity,
} from "../controllers/teamOpportunityController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/",
  protect,
  createTeamOpportunity,
);

router.get(
  "/mine",
  protect,
  getMyTeamOpportunities,
);

router.get(
  "/",
  protect,
  getPublishedTeamOpportunities,
);

router.put(
  "/:id",
  protect,
  updateTeamOpportunity,
);

router.patch(
  "/:id/withdraw",
  protect,
  withdrawTeamOpportunity,
);

router.delete(
  "/:id",
  protect,
  deleteTeamOpportunity,
);

export default router;