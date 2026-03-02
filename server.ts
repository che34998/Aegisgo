import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";

const db = new Database("safety.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    description TEXT NOT NULL,
    location_name TEXT,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    risk_level TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    user_email TEXT
  );

  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    report_id INTEGER NOT NULL,
    content TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    user_email TEXT,
    likes INTEGER DEFAULT 0,
    FOREIGN KEY (report_id) REFERENCES reports (id)
  );
`);

// Migration for existing databases
try {
  db.prepare("ALTER TABLE comments ADD COLUMN likes INTEGER DEFAULT 0").run();
} catch (e) {}

try {
  db.prepare("ALTER TABLE reports ADD COLUMN location_name TEXT").run();
} catch (e) {}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/reports", (req, res) => {
    const reports = db.prepare("SELECT * FROM reports ORDER BY timestamp DESC").all();
    res.json(reports);
  });

  app.post("/api/reports", (req, res) => {
    const { type, description, location_name, latitude, longitude, risk_level, user_email } = req.body;
    const info = db.prepare(
      "INSERT INTO reports (type, description, location_name, latitude, longitude, risk_level, user_email) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run(type, description, location_name, latitude, longitude, risk_level, user_email);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/reports/:id/comments", (req, res) => {
    const comments = db.prepare("SELECT * FROM comments WHERE report_id = ? ORDER BY timestamp ASC").all(req.params.id);
    res.json(comments);
  });

  app.post("/api/reports/:id/comments", (req, res) => {
    const { content, user_email } = req.body;
    const info = db.prepare(
      "INSERT INTO comments (report_id, content, user_email) VALUES (?, ?, ?)"
    ).run(req.params.id, content, user_email);
    res.json({ id: info.lastInsertRowid });
  });

  app.post("/api/comments/:id/like", (req, res) => {
    db.prepare("UPDATE comments SET likes = likes + 1 WHERE id = ?").run(req.params.id);
    const comment = db.prepare("SELECT * FROM comments WHERE id = ?").get(req.params.id);
    res.json(comment);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
