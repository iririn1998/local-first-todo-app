import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { migrations } from "./migrations.ts";

/** データベースファイルのパス。環境変数 `DATABASE_PATH` で変更できる */
export const databasePath = process.env.DATABASE_PATH ?? "data/todo.sqlite";

const readUserVersion = (db: DatabaseSync): number => {
  const row = db.prepare("PRAGMA user_version").get();
  return typeof row?.user_version === "number" ? row.user_version : 0;
};

const migrate = (db: DatabaseSync): void => {
  const current = readUserVersion(db);
  for (const [index, sql] of migrations.entries()) {
    if (index < current) continue;
    db.exec("BEGIN");
    try {
      db.exec(sql);
      db.exec(`PRAGMA user_version = ${index + 1}`);
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }
};

/**
 * SQLite のデータベースを開き、未適用のマイグレーションを適用する。
 * ファイルや親ディレクトリがなければ作成する。
 * @param path データベースファイルのパス。`:memory:` ならメモリ上に作成する
 * @returns 開いたデータベース
 */
export const openDatabase = (path: string): DatabaseSync => {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec("PRAGMA journal_mode = WAL");
  migrate(db);
  return db;
};
