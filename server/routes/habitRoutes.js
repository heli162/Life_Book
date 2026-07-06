import express from "express";

import {
   getHabits,
  createHabit,
  completeHabit,
  deleteHabit,
} from "../controllers/habitController.js";

import { verifyToken } from "../middleware/authmiddleware.js";

const router = express.Router();

// Get all 
router.get("/", verifyToken, getHabits);

// Create
router.post("/", verifyToken,  createHabit);


// Delete 
router.delete("/:id", verifyToken,  deleteHabit);

// Mark  as completed
router.patch("/:id/complete", verifyToken, completeHabit);

export default router;