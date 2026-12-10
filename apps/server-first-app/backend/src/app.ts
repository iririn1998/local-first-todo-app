import { Hono } from "hono";
import type { DatabaseSync } from "node:sqlite";
import { createTodoRoutes } from "./todos/routes.ts";

/**
 * HTTP API のルーティングを定義した Hono アプリを作る。
 * @param db TODO を保存するデータベース
 * @returns Hono アプリ
 */
export const createApp = (db: DatabaseSync) =>
  new Hono().get("/health", (c) => c.json({ status: "ok" })).route("/todos", createTodoRoutes(db));

/** フロントエンドから型安全に API を呼び出すための型 */
export type AppType = ReturnType<typeof createApp>;
