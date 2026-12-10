import { serve } from "@hono/node-server";
import { createApp } from "./app.ts";
import { databasePath, openDatabase } from "./db/database.ts";

const port = Number(process.env.PORT ?? 3001);
const app = createApp(openDatabase(databasePath));

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`);
});
