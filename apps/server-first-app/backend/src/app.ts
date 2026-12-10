import { Hono } from "hono";

/** HTTP API のルーティングを定義した Hono アプリ */
export const app = new Hono().get("/health", (c) => c.json({ status: "ok" }));

/** フロントエンドから型安全に API を呼び出すための型 */
export type AppType = typeof app;
