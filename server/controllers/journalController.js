import Journal from "../model/Journal.js";


// CREATE JOURNAL
export const createJournal = async (req, res) => {
    try {
        const { title, description, mood, tags, image, favorite } = req.body;

        const journal = await Journal.create({
            title,
            description,
            mood,
            tags,
            image,
            favorite,
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Journal created successfully",
            journal
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// GET MY JOURNALS (pagination + search + mood filter)
export const getMyJournals = async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        const search = req.query.search || "";
        const mood = req.query.mood || "";

        const filter = {
            user: req.user.id
        };

        if (mood) {
            filter.mood = mood;
        }

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        const journals = await Journal.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Journal.countDocuments(filter);

        res.status(200).json({
            success: true,
            total,
            page,
            totalPages: Math.ceil(total / limit),
            journals
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// GET SINGLE JOURNAL
export const getSingleJournal = async (req, res) => {
    try {

        const journal = await Journal.findById(req.params.id);

        if (!journal) {
            return res.status(404).json({
                success: false,
                message: "Journal not found"
            });
        }

        if (journal.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }

        res.status(200).json({
            success: true,
            journal
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// UPDATE JOURNAL
export const updateJournal = async (req, res) => {
    try {

        const journal = await Journal.findById(req.params.id);

        if (!journal) {
            return res.status(404).json({
                success: false,
                message: "Journal not found"
            });
        }

        if (journal.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const updatedJournal = await Journal.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "Journal updated successfully",
            updatedJournal
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// DELETE JOURNAL
export const deleteJournal = async (req, res) => {
    try {

        const journal = await Journal.findById(req.params.id);

        if (!journal) {
            return res.status(404).json({
                success: false,
                message: "Journal not found"
            });
        }

        if (journal.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }

        await Journal.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Journal deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};