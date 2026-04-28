import express from "express";
import cors from "cors";
import { peopleRouter } from "./routes/people.routes";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/people", peopleRouter);

// Health check
app.get("/", (_req, res) => {
  console.log('Demo');
  res.send("Express + TypeScript API is running!");
});

// Global error safety (basic)
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ message: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`✅ API running at http://localhost:${PORT}`);
});
