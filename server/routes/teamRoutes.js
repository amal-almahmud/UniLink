import express from "express";

import {
  createTeam,
  getTeams,
  getTeamById,
  updateTeam,
  deleteTeam,
  updateMemberRole,
  removeMember,
} from "../controllers/teamController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createTeam);

router.get("/", protect, getTeams);

router.get("/:id", protect, getTeamById);

router.put("/:id", protect, updateTeam);

router.delete("/:id", protect, deleteTeam);

router.patch(
  "/:id/members/:userId/role",
  protect,
  updateMemberRole,
);

router.delete(
  "/:id/members/:userId",
  protect,
  removeMember,
);

export default router;