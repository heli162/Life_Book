import express from "express";

import {
createMood,
  getMood,
  deleteMood,
} from "../controllers/moodController.js";

import { verifyToken } from "../middleware/authmiddleware.js";

const router = express.Router();

// Get all 
router.get("/", verifyToken, getMood);

// Create
router.post("/", verifyToken,  createMood);


// Delete 
router.delete("/:id", verifyToken,  deleteMood);


export default router;