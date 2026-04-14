import { NextResponse } from "next/server";

// Clears the authentication cookie to log the current user out.
export async function POST() {
  const response = NextResponse.json({
    message: "Logged out",
  });

  response.cookies.set("token", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  return response;
}
