import type { Todo } from "../api/todos.ts";
import { daysFromToday } from "./dueDate.ts";

const timestamp = "2026-12-01T09:00:00.000Z";

/**
 * ストーリーで使う TODO を作る。省略した項目には既定値が入る。
 * @param todo 指定する項目
 * @returns TODO
 */
export const createSampleTodo = (todo: Partial<Todo> & Pick<Todo, "id" | "title">): Todo => ({
  description: "",
  completed: false,
  priority: "medium",
  dueDate: null,
  position: 0,
  createdAt: timestamp,
  updatedAt: timestamp,
  ...todo,
});

/** ストーリーで使う TODO の一覧。期限日は今日を基準にする */
export const sampleTodos: Todo[] = [
  createSampleTodo({
    id: "5f2b7c1e-0d2a-4c3b-9a51-1f0e8d6c7b01",
    title: "企画書のレビューを依頼する",
    description: "第 3 章の数値を更新してから送る",
    priority: "high",
    dueDate: daysFromToday(0),
    position: 0,
  }),
  createSampleTodo({
    id: "5f2b7c1e-0d2a-4c3b-9a51-1f0e8d6c7b02",
    title: "請求書を発行する",
    priority: "high",
    dueDate: daysFromToday(-2),
    position: 1,
  }),
  createSampleTodo({
    id: "5f2b7c1e-0d2a-4c3b-9a51-1f0e8d6c7b03",
    title: "牛乳と卵を買う",
    priority: "low",
    position: 2,
  }),
  createSampleTodo({
    id: "5f2b7c1e-0d2a-4c3b-9a51-1f0e8d6c7b04",
    title: "歯医者の予約を取る",
    dueDate: daysFromToday(5),
    position: 3,
  }),
  createSampleTodo({
    id: "5f2b7c1e-0d2a-4c3b-9a51-1f0e8d6c7b05",
    title: "週次ミーティングの議事録を共有する",
    completed: true,
    dueDate: daysFromToday(-1),
    position: 4,
  }),
];
