import mongoose from "mongoose";
import bcrypt from 'bcrypt';
import jwt ,{type SignOptions} from 'jsonwebtoken';

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      minlength: [6, "Password must be at least 6 characters long"],
    },
    bookHistory: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
      },
    ],
    bookmarks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
      },
    ],
    refreshToken: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);


userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isPasswordValid = async function(password: string): Promise<boolean> {
    return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateAccessToken = function(): string {
    const expiry = process.env.ACCESS_TOKEN_EXPIRY || "15m";

    return jwt.sign({id : this._id},
        process.env.ACCESS_TOKEN_SECRET as string,
        {expiresIn : expiry} as SignOptions,

    )}

userSchema.methods.generateRefreshToken = function(): string {
    return jwt.sign({id : this._id},
        process.env.REFRESH_TOKEN_SECRET as string,
        {expiresIn : "7d"} as SignOptions,
    );
}

export const User = mongoose.models.User || mongoose.model("User", userSchema);