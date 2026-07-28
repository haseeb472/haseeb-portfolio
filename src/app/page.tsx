import fs from "fs/promises";
import path from "path";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function Home() {
  const dataFilePath = path.join(process.cwd(), "src/data/portfolio.json");
  
  // Read the latest portfolio data from the local JSON store
  const fileContent = await fs.readFile(dataFilePath, "utf8");
  const portfolioData = JSON.parse(fileContent);

  return <HomeClient portfolioData={portfolioData} />;
}

