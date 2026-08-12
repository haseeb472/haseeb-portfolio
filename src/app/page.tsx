import fs from "fs/promises";
import path from "path";
import { kv } from "@vercel/kv";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function Home() {
  const dataFilePath = path.join(process.cwd(), "src/data/portfolio.json");
  let portfolioData: any = null;

  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    try {
      portfolioData = await kv.get("portfolio_data");
      if (!portfolioData) {
        // Seed Vercel KV if it is empty
        const fileContent = await fs.readFile(dataFilePath, "utf8");
        portfolioData = JSON.parse(fileContent);
        await kv.set("portfolio_data", portfolioData);
      }
    } catch (error) {
      console.error("Vercel KV read error, falling back to local file:", error);
    }
  }

  if (!portfolioData) {
    // Read the latest portfolio data from the local JSON store
    const fileContent = await fs.readFile(dataFilePath, "utf8");
    portfolioData = JSON.parse(fileContent);
  }

  return <HomeClient portfolioData={portfolioData} />;
}

