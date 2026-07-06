import mongoose from "mongoose";
const goalSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,

    },
    targetDate: {
        type: Date,
    },
    status: {
        type: String,
        enum: ["pending", "Completed"],
        default: "pending"
    },
    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium",
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        require: true,
    },

},
    {
        timestamps: true,
    }

);
const Goal = mongoose.model("Goal", goalSchema);
export default Goal;