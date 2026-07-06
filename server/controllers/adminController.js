import User from "../model/User.js";
import Journal from "../model/Journal.js";
import Goal from "../model/Goal.js";
import Habit from "../model/Habit.js";
import Mood from "../model/Mood.js";


// Admin Dashboard
export const getAdminDashboard= async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalJournals = await Journal.countDocuments();
        const totalGoals = await Goal.countDocuments();
        const totalHabits = await Habit.countDocuments();
        const totalMoods = await Mood.countDocuments();

        res.status(200).json({
            success: true,
            dashboard: {
                totalUsers,
                totalJournals,
                totalGoals,
                totalHabits,
                totalMoods,
            },
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// Get All Users
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            users,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// Delete User
export const deleteUser = async (req, res) => {
    try {

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};