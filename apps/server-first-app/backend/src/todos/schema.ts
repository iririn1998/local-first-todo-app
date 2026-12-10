import { z } from "zod";

/** API で扱う TODO のスキーマ */
export const todoSchema = z.object({
  id: z.uuid(),
  title: z.string().trim().min(1),
  description: z.string(),
  completed: z.boolean(),
  priority: z.enum(["high", "medium", "low"]),
  dueDate: z.iso.date().nullable(),
  position: z.int(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

/** API で扱う TODO */
export type Todo = z.infer<typeof todoSchema>;

/** TODO を作成するときのリクエストボディのスキーマ */
export const newTodoSchema = z.object({
  title: todoSchema.shape.title,
  description: todoSchema.shape.description.default(""),
  priority: todoSchema.shape.priority.default("medium"),
  dueDate: todoSchema.shape.dueDate.default(null),
});

/** TODO を作成するときに指定する項目 */
export type NewTodo = z.infer<typeof newTodoSchema>;

/** TODO を更新するときのリクエストボディのスキーマ。省略した項目は変更せず、1 項目以上の指定が必要 */
export const todoPatchSchema = todoSchema
  .pick({ title: true, description: true, completed: true, priority: true, dueDate: true })
  .partial()
  .refine((patch) => Object.values(patch).some((value) => value !== undefined), {
    error: "At least one field is required",
  });

/** TODO を更新するときに指定する項目 */
export type TodoPatch = z.infer<typeof todoPatchSchema>;
