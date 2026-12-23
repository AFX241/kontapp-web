// Node 24 provides SQLite. The app still targets Node 20 type definitions.
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";

export function openStore(file) {
  const db = new DatabaseSync(file);
  db.exec(readFileSync("sql/conversiones.sql", "utf8"));
  return {
    prepare: sql => ({
      bind: (...args) => ({
        async run() {
          return { success: db.prepare(sql).run(...args).changes === 1 };
        },
      }),
    }),
    rows: () => db.prepare("SELECT * FROM conversiones ORDER BY accion").all().map(row => ({ ...row })),
    close: () => db.close(),
  };
}
