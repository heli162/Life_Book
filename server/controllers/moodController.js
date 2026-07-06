import Mood from "../model/Mood.js";

// add Mood
export const createMood = async (req, res) => {
  try {
    const mood = await Mood.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "mood added successfully",
      mood,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// get Mood
export const getMood = async (req, res) => {
  try {
    const moods = await Mood.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      moods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// Delete Habit
export const deleteMood = async (req, res) => {
  try {

   
    await Mood.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "mood deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};