import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import connectDB from "@/lib/db";
import {User} from "@/lib/models/users.model";

export async function GET() {
  try {
    await connectDB();

    const users = await User.find({})
      .select("-password -refreshToken -__v")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(users, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { message: "Failed to fetch users", error: error.message },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();
    const { username, name, email, password, role } = body;

    const resolvedUsername = (username || name || "").trim();
    const resolvedEmail = (email || "").trim().toLowerCase();

    if (!resolvedUsername || !resolvedEmail || !password) {
      return NextResponse.json(
        { message: "Username, email, and password are required." },
        { status: 400 },
      );
    }

    const existingUser = await User.findOne({
      $or: [{ email: resolvedEmail }, { username: resolvedUsername }],
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "A user with that email or username already exists." },
        { status: 409 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const createdUser = await User.create({
      username: resolvedUsername,
      ...(name ? { name: name.trim() } : {}),
      email: resolvedEmail,
      password: hashedPassword,
      ...(role ? { role } : {}),
    });

    const userObj = createdUser.toObject();
    delete userObj.password;
    delete userObj.refreshToken;

    return NextResponse.json(userObj, { status: 201 });
  } catch (error: any) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { message: "Failed to create user", error: error.message },
      { status: 500 },
    );
  }
}
