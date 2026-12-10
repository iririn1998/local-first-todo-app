import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import type { DatabaseSync } from "node:sqlite";
import { createTodo, deleteTodo, findTodo, listTodos, updateTodo } from "./repository.ts";
import { newTodoSchema, todoPatchSchema } from "./schema.ts";

const notFound = { message: "Todo not found" } as const;

/**
 * TODO の CRUD API のルーティングを作る。
 * @param db TODO を保存するデータベース
 * @returns `/todos` にマウントする Hono アプリ
 */
export const createTodoRoutes = (db: DatabaseSync) =>
  new Hono()
    .get("/", (c) => c.json(listTodos(db), 200))
    .post("/", zValidator("json", newTodoSchema), (c) =>
      c.json(createTodo(db, c.req.valid("json")), 201),
    )
    .get("/:id", (c) => {
      const todo = findTodo(db, c.req.param("id"));
      return todo ? c.json(todo, 200) : c.json(notFound, 404);
    })
    .patch("/:id", zValidator("json", todoPatchSchema), (c) => {
      const todo = updateTodo(db, c.req.param("id"), c.req.valid("json"));
      return todo ? c.json(todo, 200) : c.json(notFound, 404);
    })
    .delete("/:id", (c) =>
      deleteTodo(db, c.req.param("id")) ? c.body(null, 204) : c.json(notFound, 404),
    );
