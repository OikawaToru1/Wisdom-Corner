// import {NextRequest, NextResponse} from "next/server";
// import connectDB from "@/lib/db";
// import {Book} from "@/lib/models/books.model";

// export async function GET(request : Request){
//     try{
//         await connectDB();
//         const Books = await Book.find({}).populate("chapters").exec();
//         return NextResponse.json(
//             { message: "Books fetched successfully", data: Books },
//             { status: 200 },
//           );
//     }
//     catch(error){
//         console.error("Error fetching books:", error);
//         return NextResponse.json(
//             { message: "Failed to fetch books" },
//             { status: 500 },
//           );
//     }
// }

import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Book } from "@/lib/models/books.model";
import  "@/lib/models/chapters.model";


export async function GET() {
  try {
    await connectDB();

    const books = await Book.find({})
      .select("title author description image chapters")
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