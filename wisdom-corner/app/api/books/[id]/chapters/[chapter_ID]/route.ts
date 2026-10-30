import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Book } from "@/lib/models/books.model";
import { Chapter } from "@/lib/models/chapters.model";

export async function GET(request: Request, {params}:{params : Promise<{id : string, chapter_ID: string}>}) {
    const {id, chapter_ID} = await params;
    console.log("bookId:", id, "chapterId:", chapter_ID);

    try{
        await connectDB();
        const raw = await Book.findById(id).lean()
        console.log("raw:", raw);

        const byId = await Chapter.findById(chapter_ID).lean();
        const byBook = await Chapter.find({ bookId: id }).lean();
        console.log("byId:", byId);
        console.log("byBook:", byBook);
        console.log(
          "collection:",
          Chapter.collection.name,
          "db:",
          Chapter.db.name,
        );
        return NextResponse.json(
            { message: "Chapter fetched successfully", data: await Chapter.findById(chapter_ID).populate("bookId").exec() },
            { status: 200 }
        );

    }catch(error){
        console.log("Error fetching chapter:", error);
        return NextResponse.json(
            {message: "Failed to fetch chapter"},
            {status: 500}
        );
    }      
}