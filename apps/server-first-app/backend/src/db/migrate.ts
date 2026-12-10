import { databasePath, openDatabase } from "./database.ts";

openDatabase(databasePath).close();
console.log(`Database is up to date: ${databasePath}`);
