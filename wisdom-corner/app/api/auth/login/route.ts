import {NextResponse} from "next/server";
import connectDB from "@/lib/db";
import {User} from "@/lib/models/users.model";



const generateAccessAndRefreshTokens = async (userId: string) => {
  try {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (error) {
    console.error("Error generating tokens:", error);
    throw new Error("Failed to generate tokens");
  }
};


export async function POST(request: Request) {
    

    try{
      const body = await request.json();
      const { username, password } = body;

      console.log("Login attempt:", { username, password });

      if (!username || !password) {
        return NextResponse.json(
          { error: "Username and password are required" },
          { status: 400 },
        );
      }

      // connect to DB
      await connectDB(); // Ensure the database connection is established

    //   if (username !== "admin" && password !== "password123") {
    //     return NextResponse.json(
    //       { message: "Invalid username or password" },
    //       { status: 401 },
    //     );
    //   }

     const userExists = await User.findOne({
       $or: [{ username }],
     });

     if(!userExists){
        return NextResponse.json(
          { message: "Invalid username" },
          { status: 401 },
        );
     }

     const isPasswordValid = await userExists.isPasswordValid(password);

     if(!isPasswordValid){
        return NextResponse.json(
          { message: "Invalid password" },
          { status: 401 },
        );
     }

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
      userExists._id.toString(),
    );
    const loggedInUser = await User.findById(userExists._id).select("-password -refreshToken");

    if (!loggedInUser) {
      return NextResponse.json(
        { message: "User login failed" },
        { status: 500 },
      );
    }
    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24, // 1 day
    } as const;

    const response = NextResponse.json(
      { message: "User logged in successfully", user: loggedInUser, accessToken },
      { status: 200 },
    );

    response.cookies.set("refreshToken", refreshToken, options);

    return response;
    }
    catch (error) {
        console.error("Error during login:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}