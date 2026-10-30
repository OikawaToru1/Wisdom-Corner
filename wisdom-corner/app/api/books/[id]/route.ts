import {NextResponse} from "next/server";
import connectDB from "@/lib/db";
import {Book} from "@/lib/models/books.model";
import {Chapter} from "@/lib/models/chapters.model";

export async function GET(request: Request, {params}:{params : Promise<{id : string}>}) {

    const {id} = await params;
    console.log("bookId:", id);
    

    try{
        await connectDB();
        const raw = await Book.findById(id).lean()
        console.log("raw:", raw);
        

        const byId = await Chapter.findById("6ae1e8338e63659d0e3cbcf7").lean();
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
            { message: "Book fetched successfully", data: await Book.findById(id).populate("chapters").exec() },
            { status: 200 }
        );

    }catch(error){
        console.log("Error fetching books:", error);
        return NextResponse.json(
            {message: "Failed to fetch books"},
            {status: 500}
        );
    }
}



