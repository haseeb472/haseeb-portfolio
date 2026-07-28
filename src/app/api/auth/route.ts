import { NextRequest } from "next/server";
import { cookies } from "next/headers";

const DEFAULT_PASSWORD = "admin123";

// Simple cookie-based session handler
export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();
    const envPassword = process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD;

    if (password === envPassword) {
      const cookieStore = await cookies();
      cookieStore.set("portfolio_admin_session", "authenticated", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24, // 24 hours
        path: "/",
      });
      return Response.json({ success: true });
    }

    return Response.json({ success: false, error: "Incorrect password" }, { status: 401 });
  } catch (error) {
    return Response.json({ success: false, error: "Invalid request payload" }, { status: 400 });
  }
}

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get("portfolio_admin_session");

  if (session && session.value === "authenticated") {
    return Response.json({ authenticated: true });
  }
  return Response.json({ authenticated: false }, { status: 401 });
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete("portfolio_admin_session");
  return Response.json({ success: true });
}
