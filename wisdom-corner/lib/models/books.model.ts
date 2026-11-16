import mongoose from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const bookSchema = new mongoose.Schema({
      title : {
        type: String,
        required: true,
        trim: true,
      },
        author : {
        type: String,
        default : "Srila Prabhupada",
      },
      description : {
        type: String,
        required: true,
        trim: true,
      },
      image : {
        type: String,
        required: true,
      },
      level : {
        type: String,
        required: true,
        enum: ["Beginner", "Intermediate", "Advanced"],
        index: true,
      },
      chapters : [
        {
          type : mongoose.Schema.Types.ObjectId,
          ref: "Chapter",
          required : true,
        }
      ],
      link : {
        type: String,
        trim: true,
        default: "",
      },


});

bookSchema.plugin(mongooseAggregatePaginate);

export const Book = mongoose.models.Book || mongoose.model("Book", bookSchema);
