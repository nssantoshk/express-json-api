import { Router } from "express";
import { readDb, writeDb, getNextId } from "../db/fileDb";
import { Person } from "../types/person";

export const peopleRouter = Router();

/**
 * GET /people
 * Read all people
 */
peopleRouter.get("/", async (_req, res) => {
  const db = await readDb();
  res.json(db.people);
});

/**
 * GET /people/:id
 * Read one person by id
 */
peopleRouter.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const db = await readDb();

  const person = db.people.find(p => p.id === id);
  if (!person) return res.status(404).json({ message: "Person not found" });

  res.json(person);
});

/**
 * POST /people
 * Create new person
 * Body: { name, age, city }
 */
peopleRouter.post("/", async (req, res) => {
  const { name, age, city } = req.body as Partial<Person>;

  // Basic validation
  if (!name || typeof name !== "string") {
    return res.status(400).json({ message: "name is required (string)" });
  }
  if (age === undefined || typeof age !== "number") {
    return res.status(400).json({ message: "age is required (number)" });
  }
  if (!city || typeof city !== "string") {
    return res.status(400).json({ message: "city is required (string)" });
  }

  const db = await readDb();
  const newPerson: Person = {
    id: getNextId(db.people),
    name,
    age,
    city
  };

  db.people.push(newPerson);
  await writeDb(db);

  res.status(201).json(newPerson);
});

/**
 * PUT /people/:id
 * Full update (replace name, age, city)
 */
peopleRouter.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { name, age, city } = req.body as Partial<Person>;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ message: "name is required (string)" });
  }
  if (age === undefined || typeof age !== "number") {
    return res.status(400).json({ message: "age is required (number)" });
  }
  if (!city || typeof city !== "string") {
    return res.status(400).json({ message: "city is required (string)" });
  }

  const db = await readDb();
  const index = db.people.findIndex(p => p.id === id);

  if (index === -1) return res.status(404).json({ message: "Person not found" });

  db.people[index] = { id, name, age, city };
  await writeDb(db);

  res.json(db.people[index]);
});

/**
 * PATCH /people/:id
 * Partial update (any subset of fields)
 */
peopleRouter.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const updates = req.body as Partial<Person>;

  const db = await readDb();
  const person = db.people.find(p => p.id === id);
  if (!person) return res.status(404).json({ message: "Person not found" });

  if (updates.name !== undefined && typeof updates.name !== "string") {
    return res.status(400).json({ message: "name must be a string" });
  }
  if (updates.age !== undefined && typeof updates.age !== "number") {
    return res.status(400).json({ message: "age must be a number" });
  }
  if (updates.city !== undefined && typeof updates.city !== "string") {
    return res.status(400).json({ message: "city must be a string" });
  }

  Object.assign(person, updates);
  await writeDb(db);

  res.json(person);
});

/**
 * DELETE /people/:id
 */
peopleRouter.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const db = await readDb();

  const index = db.people.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ message: "Person not found" });

  const deleted = db.people.splice(index, 1)[0];
  await writeDb(db);

  res.json({ message: "Deleted", deleted });
});
