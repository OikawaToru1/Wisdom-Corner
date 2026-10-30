import { NextResponse } from "next/server";
import { User } from "@/lib/models/users.model";
import connectDB from "@/lib/db";

export async function POST(request: Request) {
  try {
    // 1. Extract JSON body
    const { username, email, password } = await request.json();

    // 2. Validate input fields BEFORE database operations
    if (!username || !email || !password) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 },
      );
    }

    // 3. Connect to database
    await connectDB();

    // 4. Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 409 },
      );
    }

    // 5. Create user
    const newUser = await User.create({
      username,
      email,
      password,
    });

    // 6. Query created user excluding password
    const createdUser = await User.findById(newUser._id).select(
      "-password -refreshToken",
    );
    if (!createdUser) {
      return NextResponse.json(
        { message: "User creation failed" },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { message: "User registered successfully", user: createdUser },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error during user registration:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

// import {User} from "@/lib/models/users.model";
// import jwt from "jsonwebtoken";
// import connectDB from "@/lib/db";
// import { NextResponse } from "next/dist/server/web/spec-extension/response";
// import { NextApiResponse, NextApiRequest } from "next/dist/shared/lib/utils";

// async function registerUser(request :NextApiRequest, response:NextApiResponse) {
//     await connectDB(); // Ensure the database connection is established
//     const data =  request;

//     console.log("Database connection established for user registration", data);

//     try{
//         const { username, email, password } = await request.body;
//         const existingUser = await User.findOne({
//           $or: [{ username }, { email }],
//         });

//         console.log("Registering user:", { username, email, password });

//         if(!username || !email || !password){
//             return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
//         }

//         if (existingUser) {
//             return NextResponse.json({ message: "User already exists" }, { status: 409 });
//         }

//         const newUser = await User.create({
//             username,
//             email,
//             password,
//         });

//         const createdUser = await User.findOne({ _id: newUser._id}).select("-password -refreshToken");
//         if(!createdUser){
//             return NextResponse.json({ message: "User creation failed" }, { status: 500 });
//         }

//         return NextResponse.json({ message: "User registered successfully", user: createdUser }, { status: 201 });

//     }catch (error) {
//         console.error("Error during user registration:", error);
//         return NextResponse.json({ message: "Internal server error" }, { status: 500 });
//     }

// }
