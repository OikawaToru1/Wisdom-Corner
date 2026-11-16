import jwt from "jsonwebtoken";
import type { NextRequest } from "next/server";

/**
 * Returns the logged-in user's id from the access token, or null.
 * Reads "Authorization: Bearer <token>" first, then a cookie named "accessToken".
 * If your login route stores the token under another cookie name, change it below.
 * The id always comes from the verified token, never from the request body.
 */
export function getUserId(request: NextRequest): string | null {
  const header = request.headers.get("authorization");
  const token = header?.startsWith("Bearer ")
    ? header.slice(7)
    : request.cookies.get("accessToken")?.value;

  if (!token) return null;

  try {
    const payload = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET as string,
    );
    if (typeof payload === "string") return null;
    return typeof payload.id === "string" ? payload.id : null;
  } catch {
    return null; // expired, tampered with, or wrong secret
  }
}
