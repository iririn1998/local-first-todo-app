import { openDatabase } from "./database.ts";

const path = process.env.DATABASE_PATH ?? "data/todo.sqlite";

openDatabase(path).close();
console.log(`Database is up to date: ${path}`);
