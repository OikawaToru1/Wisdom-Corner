import mongoose from "mongoose";

const chapterSchema = new mongoose.Schema({
    title : {
        type: String,
        required: true,
        trim: true,
    },
    description : {
        type: String,
        required: false,
        trim: true,
    },
    questions : [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question",
        }
    ],
    book : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
    },
},{timestamps: true});

export const Chapter = mongoose.model("Chapter", chapterSchema);