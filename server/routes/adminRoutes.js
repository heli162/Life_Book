import express from "express";

import {
    getAdminDashboard,
    getAllUsers,
    deleteUser,
} from "../controllers/adminController.js";

import {
    verifyToken,
    isAdmin
} from "../middleware/authmiddleware.js";

const router = express.Router();

router.get(
    "/dashboard",
    verifyToken,
    isAdmin,
  getAdminDashboard
);
router.put(
    "/users",
    verifyToken,
    isAdmin,
    getAllUsers
);
router.delete(
    "/users/:id",
     verifyToken,
    isAdmin,
    deleteUser
);
export default router;


