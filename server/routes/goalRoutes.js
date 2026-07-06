import express from "express";

import {
  getMyGoals,
  createGoal,
  updateGoal,
  deleteGoal,
  completeGoal,
} from "../controllers/goalController.js";

import { verifyToken } from "../middleware/authmiddleware.js";

const router = express.Router();

// Get all goals
router.get("/", verifyToken, getMyGoals);

// Create goal
router.post("/", verifyToken, createGoal);

// Update goal
router.put("/:id", verifyToken, updateGoal);

// Delete goal
router.delete("/:id", verifyToken, deleteGoal);

// Mark goal as completed
router.patch("/:id/complete", verifyToken, completeGoal);

export default router;