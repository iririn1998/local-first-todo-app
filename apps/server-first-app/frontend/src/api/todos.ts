import type { AppType } from "@server-first-app/backend/app";
import { hc, type InferRequestType, type InferResponseType, parseResponse } from "hono/client";

const client = hc<AppType>("/api");

/** 応答がないときにリクエストを打ち切るまでの時間（ミリ秒） */
export const requestTimeout = 10_000;

const requestInit = (signal?: AbortSignal): { init: RequestInit } => {
  const timeout = AbortSignal.timeout(requestTimeout);
  return { init: { signal: signal ? AbortSignal.any([signal, timeout]) : timeout } };
};

/** サーバーに保存されている TODO */
export type Todo = InferResponseType<typeof client.todos.$get, 200>[number];

/** TODO の優先度 */
export type Priority = Todo["priority"];

/** TODO を作成するときに指定する項目 */
export type NewTodo = InferRequestType<typeof client.todos.$post>["json"];

/** TODO を更新するときに指定する項目。省略した項目は変更しない */
export type TodoPatch = InferRequestType<(typeof client.todos)[":id"]["$patch"]>["json"];

/**
 * TODO の一覧を並び順で取得する。{@link requestTimeout} を過ぎても応答がなければ失敗する。
 * @param signal リクエストを中断するためのシグナル
 * @returns TODO の一覧
 */
export const fetchTodos = (signal?: AbortSignal): Promise<Todo[]> =>
  parseResponse(client.todos.$get(undefined, requestInit(signal)));

/**
 * TODO を作成する。{@link requestTimeout} を過ぎても応答がなければ失敗する。
 * @param input 作成する TODO の項目
 * @returns 作成された TODO
 */
export const createTodo = (input: NewTodo): Promise<Todo> =>
  parseResponse(client.todos.$post({ json: input }, requestInit()));

/**
 * TODO を更新する。{@link requestTimeout} を過ぎても応答がなければ失敗する。
 * @param id 更新する TODO の id
 * @param patch 変更する項目
 * @returns 更新後の TODO
 */
export const updateTodo = (id: string, patch: TodoPatch): Promise<Todo> =>
  parseResponse(client.todos[":id"].$patch({ param: { id }, json: patch }, requestInit()));

/**
 * TODO を削除する。{@link requestTimeout} を過ぎても応答がなければ失敗する。
 * @param id 削除する TODO の id
 */
export const deleteTodo = async (id: string): Promise<void> => {
  await parseResponse(client.todos[":id"].$delete({ param: { id } }, requestInit()));
};
