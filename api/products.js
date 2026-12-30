import { readFileSync } from "node:fs";

export default function handler(req, res) {
  const file = readFileSync(new URL("../db.json", import.meta.url), "utf-8");
  const data = JSON.parse(file);

  return res.status(200).json(data.products);
}
