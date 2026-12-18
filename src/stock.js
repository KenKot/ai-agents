import { readFile } from "node:fs/promises";

export async function getStock(itemId) {
  console.log("Fetching the stock for item:", itemId);

  const data = await readFile(new URL("../public/stock.json", import.meta.url), "utf8");
  const stock = JSON.parse(data);
  return stock[itemId];
}
