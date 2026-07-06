import mongoose from "mongoose";

const journalSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        mood: {
            type: String,
            enum: ["happy", "neutral", "excited", "angry", "sad"],
            default: "neutral",
            set: (v) => v.toLowerCase()
        },

        tags: [
            {
                type: String,
            },
        ],

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        image: {
            type: String,
            default: "",
        },

        favorite: {
            type: Boolean,
            default: false,
        },
    },

    {
        timestamps: true,
    }
);


export default mongoose.model("Journal", journalSchema);