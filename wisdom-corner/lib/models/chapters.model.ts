import mongoose from "mongoose";

const chapterSchema = new mongoose.Schema({
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: true,
  },
  number: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  questions: [
    {
      text: {
        type: String,
        required: true,
        trim: true,
      },
      options: [
       { type : String,
        required: true,}
      ],
      correctAnswer: {
        type: String,
        required: true,
      },
      explanation: {
        type: String,
        required: false,
        trim: true,
      },
    },
  ],
});



export const Chapter = mongoose.models.Chapter || mongoose.model("Chapter", chapterSchema);