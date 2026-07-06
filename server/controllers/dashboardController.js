import Journal from "../model/Journal.js";
import Goal from "../model/Goal.js";
import Habit from "../model/Habit.js";
import Mood from "../model/Mood.js";

export const getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const totalJournals = await Journal.countDocuments({ user: userId });

    const totalGoals = await Goal.countDocuments({ user: userId });

    const completedGoals = await Goal.countDocuments({
      user: userId,
      status: "Completed",
    });

    const totalHabits = await Habit.countDocuments({ user: userId });

    const totalMoods = await Mood.countDocuments({ user: userId });

    const latestJournal = await Journal.findOne({ user: userId }).sort({
      createdAt: -1,
    });

    const latestMood = await Mood.findOne({ user: userId }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      dashboard: {
        totalJournals,
        totalGoals,
        completedGoals,
        totalHabits,
        totalMoods,
        latestJournal,
        latestMood,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};