import { promises as fs } from "fs";
import path from "path";
import { Person } from "../types/person";

const DB_PATH = path.join(process.cwd(), "db.json");

// Shape of our JSON file
type DbShape = {
  people: Person[];
};

// Read db.json
export async function readDb(): Promise<DbShape> {
  const raw = await fs.readFile(DB_PATH, "utf-8");
  return JSON.parse(raw) as DbShape;
}

// Write db.json (overwrite)
export async function writeDb(data: DbShape): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

// Generate next ID safely (simple strategy)
export function getNextId(people: Person[]): number {
  const maxId = people.reduce((max, p) => Math.max(max, p.id), 0);
  return maxId + 1;
}
