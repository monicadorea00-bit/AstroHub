import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import Database from "better-sqlite3";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("astrohub.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    xp INTEGER DEFAULT 0,
    level TEXT DEFAULT 'Iniciante'
  );

  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    image_url TEXT,
    caption TEXT,
    likes INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS academy_progress (
    user_id INTEGER,
    lesson_id TEXT,
    completed INTEGER DEFAULT 0,
    PRIMARY KEY(user_id, lesson_id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/events", (req, res) => {
    // Mocking some astronomical events for now
    const events = [
      { id: 1, title: "Chuva de Meteoros Líridas", date: "2026-04-22", type: "Meteor Shower", visibility: "Alta" },
      { id: 2, title: "Eclipse Lunar Parcial", date: "2026-03-14", type: "Eclipse", visibility: "Média" },
      { id: 3, title: "Conjunção Marte-Júpiter", date: "2026-05-10", type: "Conjunction", visibility: "Alta" },
      { id: 4, title: "Superlua", date: "2026-06-15", type: "Moon", visibility: "Excelente" },
    ];
    res.json(events);
  });

  app.get("/api/posts", (req, res) => {
    const posts = db.prepare("SELECT posts.*, users.username FROM posts JOIN users ON posts.user_id = users.id ORDER BY created_at DESC").all();
    res.json(posts);
  });

  app.post("/api/posts", (req, res) => {
    const { user_id, image_url, caption } = req.body;
    const info = db.prepare("INSERT INTO posts (user_id, image_url, caption) VALUES (?, ?, ?)").run(user_id, image_url, caption);
    res.json({ id: info.lastInsertRowid });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
