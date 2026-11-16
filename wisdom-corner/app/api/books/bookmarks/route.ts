import { NextResponse, NextRequest } from "next/server";
import mongoose from "mongoose";
import { Book } from "@/lib/models/books.model";
import { User } from "@/lib/models/users.model";
import connectDB from "@/lib/db";
import { getUserId } from "@/lib/auth";

export const dynamic = "force-dynamic";

const unauthorized = () =>
  NextResponse.json({ message: "Please log in" }, { status: 401 });

// GET /api/bookmarks  ->  { message, data: Book[] }  (newest bookmark first)
export async function GET(request: NextRequest) {
  const userId = getUserId(request);
  if (!userId) return unauthorized();

  try {
    await connectDB();

    const user = await User.findById(userId)
      .select("bookmarks")
      .populate({
        path: "bookmarks",
        model: Book,
        select: "title author description image level",
      })
      .lean();

    if (!user) return unauthorized();

    const data = [...(user.bookmarks ?? [])].reverse();
    return NextResponse.json({
      message: "Bookmarks fetched successfully",
      data,
    });
  } catch (error) {
    console.error("Error fetching bookmarks:", error);
    return NextResponse.json(
      { message: "Failed to fetch bookmarks" },
      { status: 500 },
    );
  }
}

// POST /api/bookmarks  body: { bookId }  ->  adds the bookmark (safe to repeat)
export async function POST(request: NextRequest) {
  const userId = getUserId(request);
  if (!userId) return unauthorized();

  const body = await request.json().catch(() => null);
  const bookId = body?.bookId;

  if (typeof bookId !== "string" || !mongoose.isValidObjectId(bookId)) {
    return NextResponse.json({ message: "Invalid book id" }, { status: 400 });
  }

  try {
    await connectDB();

    if (!(await Book.exists({ _id: bookId }))) {
      return NextResponse.json({ message: "Book not found" }, { status: 404 });
    }

    // $addToSet: adding the same book twice never creates a duplicate
    const res = await User.updateOne(
      { _id: userId },
      { $addToSet: { bookmarks: bookId } },
    );
    if (res.matchedCount === 0) return unauthorized();

    return NextResponse.json(
      { message: "Bookmarked", data: { bookId, bookmarked: true } },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error adding bookmark:", error);
    return NextResponse.json(
      { message: "Failed to add bookmark" },
      { status: 500 },
    );
  }
}

// DELETE /api/bookmarks?bookId=...  ->  removes the bookmark (safe to repeat)
export async function DELETE(request: NextRequest) {
  const userId = getUserId(request);
  if (!userId) return unauthorized();

  const bookId = request.nextUrl.searchParams.get("bookId");

  if (!bookId || !mongoose.isValidObjectId(bookId)) {
    return NextResponse.json({ message: "Invalid book id" }, { status: 400 });
  }

  try {
    await connectDB();

    const res = await User.updateOne(
      { _id: userId },
      { $pull: { bookmarks: bookId } },
    );
    if (res.matchedCount === 0) return unauthorized();

    return NextResponse.json({
      message: "Bookmark removed",
      data: { bookId, bookmarked: false },
    });
  } catch (error) {
    console.error("Error removing bookmark:", error);
    return NextResponse.json(
      { message: "Failed to remove bookmark" },
      { status: 500 },
    );
  }
}