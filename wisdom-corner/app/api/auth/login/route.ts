import {NextResponse} from "next/server";
import connectDB from "@/lib/db";
// import User from "@/lib/models/users.model";

export async function POST(request: Request) {
    await connectDB(); // Ensure the database connection is established

    try{
        const body = await request.json();
        const { username, password } = body;

        console.log("Login attempt:", { username, password });

        if(!username || !password){
            return NextResponse.json({ error: "Username and password are required" }, { status: 400 });
        }

        if(username !== "admin" && password !== "password123"){
            return NextResponse.json({ message: "Invalid username or password" }, { status: 401 });
        }

        const response = NextResponse.json(
            {
                message: "Login successful",
                user: {
                    username: "admin",
                    role: "admin"
                }
            },
            { status: 200 }
        );      

        response.cookies.set("token","dummy-token-value",{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 24, // 1 day  
        });
        return response;
    }
    catch (error) {
        console.error("Error during login:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}