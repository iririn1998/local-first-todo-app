import type { DatabaseSync } from "node:sqlite";
import { z } from "zod";
import { type NewTodo, type Todo, type TodoPatch, todoSchema } from "./schema.ts";

const todoRowSchema = z.object({
  id: todoSchema.shape.id,
  title: todoSchema.shape.title,
  description: todoSchema.shape.description,
  completed: z.union([z.literal(0), z.literal(1)]),
  priority: todoSchema.shape.priority,
  due_date: todoSchema.shape.dueDate,
  position: todoSchema.shape.position,
  created_at: todoSchema.shape.createdAt,
  updated_at: todoSchema.shape.updatedAt,
});

type TodoRow = z.infer<typeof todoRowSchema>;

const toTodo = (row: TodoRow): Todo => ({
  id: row.id,
  title: row.title,
  description: row.description,
  completed: row.completed === 1,
  priority: row.priority,
  dueDate: row.due_date,
  position: row.position,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

/**
 * TODO の一覧を並び順で返す。
 * @param db データベース
 * @returns TODO の一覧
 */
export const listTodos = (db: DatabaseSync): Todo[] => {
  const rows = z
    .array(todoRowSchema)
    .parse(db.prepare("SELECT * FROM todos ORDER BY position, created_at").all());
  return rows.map(toTodo);
};

/**
 * id で TODO を探す。
 * @param db データベース
 * @param id TODO の id
 * @returns 見つかった TODO。なければ undefined
 */
export const findTodo = (db: DatabaseSync, id: string): Todo | undefined => {
  const row = todoRowSchema
    .optional()
    .parse(db.prepare("SELECT * FROM todos WHERE id = ?").get(id));
  return row && toTodo(row);
};

/**
 * TODO を未完了の状態で一覧の末尾に作成する。
 * @param db データベース
 * @param input 作成する TODO の項目
 * @returns 作成した TODO
 */
export const createTodo = (db: DatabaseSync, input: NewTodo): Todo => {
  const row = db
    .prepare(
      `
      INSERT INTO todos (id, title, description, priority, due_date, position)
      VALUES (:id, :title, :description, :priority, :dueDate,
        (SELECT coalesce(max(position), -1) + 1 FROM todos))
      RETURNING *
      `,
    )
    .get({
      id: crypto.randomUUID(),
      title: input.title,
      description: input.description,
      priority: input.priority,
      dueDate: input.dueDate,
    });
  return toTodo(todoRowSchema.parse(row));
};

/**
 * TODO の指定した項目だけを更新し、更新日時を現在時刻にする。
 * @param db データベース
 * @param id TODO の id
 * @param patch 変更する項目。省略した項目と値が undefined の項目は変更しない
 * @returns 更新後の TODO。なければ undefined
 */
export const updateTodo = (db: DatabaseSync, id: string, patch: TodoPatch): Todo | undefined => {
  const row = db
    .prepare(
      `
      UPDATE todos
      SET title = coalesce(:title, title),
        description = coalesce(:description, description),
        completed = coalesce(:completed, completed),
        priority = coalesce(:priority, priority),
        due_date = CASE WHEN :hasDueDate THEN :dueDate ELSE due_date END,
        updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
      WHERE id = :id
      RETURNING *
      `,
    )
    .get({
      id,
      title: patch.title ?? null,
      description: patch.description ?? null,
      completed: patch.completed === undefined ? null : Number(patch.completed),
      priority: patch.priority ?? null,
      hasDueDate: patch.dueDate === undefined ? 0 : 1,
      dueDate: patch.dueDate ?? null,
    });
  return row && toTodo(todoRowSchema.parse(row));
};

/**
 * TODO を削除する。
 * @param db データベース
 * @param id TODO の id
 * @returns 削除したら true、なければ false
 */
export const deleteTodo = (db: DatabaseSync, id: string): boolean =>
  db.prepare("DELETE FROM todos WHERE id = ?").run(id).changes > 0;
