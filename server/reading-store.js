import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { validReading } from "../src/ai-contract.js";

const defaultPath = fileURLToPath(
  new URL("../data/readings.sqlite", import.meta.url),
);

export function openStore(path = defaultPath) {
  if (path !== ":memory:")
    mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);
  db.exec(`PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS readings (
      id TEXT PRIMARY KEY,
      content TEXT NOT NULL
    ) WITHOUT ROWID`);
  const lookup = db.prepare("SELECT content FROM readings WHERE id=?");
  const insert = db.prepare(
    "INSERT OR IGNORE INTO readings (id,content) VALUES (?,?)",
  );
  const remove = db.prepare("DELETE FROM readings WHERE id=? AND content=?");
  const any = db.prepare("SELECT 1 FROM readings LIMIT 1");
  function get(id) {
    const row = lookup.get(id);
    if (!row) return null;
    let value;
    try {
      value = JSON.parse(row.content);
    } catch {}
    if (validReading(value)) return value;
    remove.run(id, row.content);
    return null;
  }
  function save(id, reading) {
    // Never overwrite a result already committed by a concurrent writer.
    if (!validReading(reading)) throw new Error("Invalid reading");
    if (insert.run(id, JSON.stringify(reading)).changes) return reading;
    return get(id);
  }
  return { get, save, hasSaved: () => !!any.get(), close: () => db.close() };
}
