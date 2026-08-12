import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import fs from "fs/promises";
import path from "path";
import { put } from "@vercel/blob";

// Helper to verify session cookie
async function isAuthenticated() {
  const cookieStore = await cookies();
  const session = cookieStore.get("portfolio_admin_session");
  return session && session.value === "authenticated";
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return Response.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Generate unique name for the file
    const timestamp = Date.now();
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const filename = `${timestamp}_${sanitizedName}`;

    // Upload to Vercel Blob (uses BLOB_READ_WRITE_TOKEN or OIDC when on Vercel)
    if (process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL === "1") {
      try {
        const blob = await put(filename, file, { access: "public" });
        return Response.json({ 
          success: true, 
          url: blob.url 
        });
      } catch (err: any) {
        // If we are on Vercel, throw so the outer catch returns the error
        if (process.env.VERCEL === "1") {
          throw new Error(`Vercel Blob Upload Failed: ${err.message}`);
        }
        // Locally, we log a warning and let it fall back to saving on disk
        console.warn("Vercel Blob put failed in local dev, falling back to disk:", err.message);
      }
    }

    // Local fallback
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Setup upload directory inside public/
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });

    const filePath = path.join(uploadDir, filename);

    // Save file
    await fs.writeFile(filePath, buffer);

    return Response.json({ 
      success: true, 
      url: `/uploads/${filename}` 
    });
  } catch (error: any) {
    return Response.json({ 
      error: error.message || "Failed to upload file" 
    }, { status: 500 });
  }
}
