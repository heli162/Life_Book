import mongoose from "mongoose";

const moodlSchema = new mongoose.Schema(
    {
      

        mood: {
            type: String,
            enum: ["happy", "neutral", "excited", "angry", "sad"],
            default: "neutral",
            set: (v) => v.toLowerCase()
        },

        note: [
            {
                type: String,
                default:"",
            },
        ],

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },

    {
        timestamps: true,
    }
);

const Mood = mongoose.model("Mood",moodlSchema);

export default Mood;