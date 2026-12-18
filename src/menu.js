import { readFile } from "node:fs/promises";

export async function getMenu() {
  console.log("Fetching menu items...");

  const data = await readFile(new URL("../public/menu.json", import.meta.url), "utf8");
  return JSON.parse(data);
}
