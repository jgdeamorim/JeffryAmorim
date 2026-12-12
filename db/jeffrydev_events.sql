-- Eventos de clique da BIO (sem dados pessoais: sem IP, user-agent, cookie ou id de visitante).
CREATE TABLE IF NOT EXISTS jeffrydev_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  page TEXT NOT NULL,
  link TEXT NOT NULL,
  tab TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_jeffrydev_events_link ON jeffrydev_events (page, link, created_at);
