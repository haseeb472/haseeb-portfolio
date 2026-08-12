import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import fs from "fs/promises";
import path from "path";
import { kv } from "@vercel/kv";

const dataFilePath = path.join(process.cwd(), "src/data/portfolio.json");

// Helper to verify session cookie
async function isAuthenticated() {
  const cookieStore = await cookies();
  const session = cookieStore.get("portfolio_admin_session");
  return session && session.value === "authenticated";
}

export async function GET() {
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    try {
      let data = await kv.get("portfolio_data");
      if (!data) {
        // Seed
        const fileContent = await fs.readFile(dataFilePath, "utf-8");
        data = JSON.parse(fileContent);
        await kv.set("portfolio_data", data);
      }
      return Response.json(data);
    } catch (error) {
      console.error("Vercel KV read error in GET route, falling back to local file:", error);
    }
  }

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

    if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
      await kv.set("portfolio_data", body);
      return Response.json({ success: true });
    }

    // Write file back to disk format nicely
    await fs.writeFile(dataFilePath, JSON.stringify(body, null, 2), "utf-8");
    return Response.json({ success: true });
  } catch (error: any) {
    return Response.json({ error: error.message || "Failed to update portfolio data" }, { status: 500 });
  }
}
