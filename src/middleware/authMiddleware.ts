import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";

// Reads the auth token from cookies and returns the decoded user payload.
export async function getUserFromToken() {
  const cookieStore = cookies();
  const token = (await cookieStore).get("token")?.value;

  if (!token) {
    return null;
  }

  const decoded = verifyToken(token);

  if (!decoded) {
    return null;
  }

  return decoded;
}
