

import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Book } from "@/lib/models/books.model";
import  "@/lib/models/chapters.model";


export async function GET() {
  try {
    await connectDB();

  //  const result = await Book.updateMany(
  //    { link: { $in: [null, ""] } },
  //    { $set: { link: "https://vedabase.io/en/library/" } },
  //    { strict: false },
  //  );

  //  console.log(
  //    `Updated ${result.modifiedCount} books with default Vedabase link.`,
  //  );
    const books = await Book.find({})
      .select("title author description image level link chapters")
      .populate("chapters", "number title")
      .lean()
      .exec();

    return NextResponse.json(
      { message: "Books fetched successfully", data: books },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error fetching books:", error);
    return NextResponse.json(
      { message: "Failed to fetch books" },
      { status: 500 },
    );
  }
}