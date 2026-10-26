import {User} from "@/lib/models/users.model";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import { NextResponse } from "next/dist/server/web/spec-extension/response";

async function registerUser(request: Request) {
    await connectDB(); // Ensure the database connection is established

    const { username, email, password } = await request.json();

    console.log("Registering user:", { username, email, password });

    try{
        if(!username || !email || !password){
            throw new Error("Username, email, and password are required");
        }


        const existingUser = await User.findOne({ $or: [{ username }, { email }] });

        return NextResponse.json({ message: "User already exists" }, { status: 409 });

    }catch (error) {
        console.error("Error during user registration:", error);
        throw new Error("Internal Server Error");
    }

}
