import express from "express";

import {
    createJournal,
    getMyJournals,
    updateJournal,
    deleteJournal,
    getSingleJournal
} from "../controllers/journalController.js";

import { verifyToken } from "../middleware/authmiddleware.js";

const router = express.Router();


// ADD JOURNAL
router.post("/", verifyToken, createJournal);


// GET MY JOURNALS
router.get("/", verifyToken, getMyJournals);


// GET SINGLE JOURNAL
router.get("/:id", verifyToken, getSingleJournal);


// UPDATE JOURNAL
router.put("/:id", verifyToken, updateJournal);


// DELETE JOURNAL
router.delete("/:id", verifyToken, deleteJournal);

//single 
router.get("/:id", verifyToken, getSingleJournal);


export default router;