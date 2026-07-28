import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import fs from "fs/promises";
import path from "path";

const dataFilePath = path.join(process.cwd(), "src/data/portfolio.json");

// Helper to verify session cookie
async function isAuthenticated() {
  const cookieStore = await cookies();
  const session = cookieStore.get("portfolio_admin_session");
  return session && session.value === "authenticated";
}

export async function GET() {
  try {
    const data = await fs.readFile(dataFilePath, "utf-8");
    return new Response(data, {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return Response.json({ error: "Failed to read portfolio data" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    
    // Simple validation: check if required root elements exist
    if (!body.profile || !body.services || !body.skills || !body.projects) {
      return Response.json({ error: "Invalid data format" }, { status: 400 });
    }

    // Write file back to disk format nicely
    await fs.writeFile(dataFilePath, JSON.stringify(body, null, 2), "utf-8");
    return Response.json({ success: true });
  } catch (error: any) {
    return Response.json({ error: error.message || "Failed to update portfolio data" }, { status: 500 });
  }
}
