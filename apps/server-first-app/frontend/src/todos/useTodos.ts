import { DetailedError } from "hono/client";
import { startTransition, useEffect, useEffectEvent, useRef, useState } from "react";
import {
  createTodo,
  deleteTodo,
  fetchTodos,
  type NewTodo,
  type Todo,
  type TodoPatch,
  updateTodo,
} from "../api/todos.ts";

/** サーバーから取得する TODO の一覧の状態 */
export type TodosState =
  | { status: "loading" }
  | {
      status: "error";
      /** 続けて読み込みに失敗した回数 */
      attempts: number;
    }
  | { status: "success"; todos: Todo[] };

/** {@link useTodos} が返す、TODO の一覧の状態と操作 */
export type TodosController = {
  /** TODO の一覧の状態 */
  state: TodosState;
  /** 一覧をサーバーから取得している最中なら true */
  isFetching: boolean;
  /** 一覧を取得し直せず、表示している一覧が最新ではないかもしれないなら true */
  isStale: boolean;
  /** 直前の操作が失敗したときに表示するメッセージ */
  errorMessage: string | undefined;
  /** 操作が失敗したときのメッセージを消す */
  dismissError: () => void;
  /** 一覧をサーバーから取得し直す。取得している間も表示中の一覧は残し、取得が終わると解決する */
  refresh: () => Promise<void>;
  /** TODO を追加する。成功したら作成された TODO を返す */
  add: (input: NewTodo) => Promise<Todo | undefined>;
  /** TODO を更新する。成功したら true を返す */
  update: (id: string, patch: TodoPatch) => Promise<boolean>;
  /** TODO を削除する。成功したら true を返す */
  remove: (id: string) => Promise<boolean>;
  /** 完了済みの TODO をすべて削除する。すべて成功したら true を返す */
  removeCompleted: () => Promise<boolean>;
};

const revalidateInterval = 5_000;

const notFoundMessage = "TODO が見つかりませんでした。ほかの画面で削除された可能性があります";

class TodoNotFoundError extends Error {}

const isNotFound = (error: unknown): boolean =>
  error instanceof DetailedError && error.statusCode === 404;

const deleteTodoIfExists = async (id: string): Promise<void> => {
  try {
    await deleteTodo(id);
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }
};

const upsert = (todos: Todo[], todo: Todo): Todo[] =>
  todos.some(({ id }) => id === todo.id)
    ? todos.map((current) => (current.id === todo.id ? todo : current))
    : [...todos, todo];

/**
 * サーバーに保存されている TODO の一覧を取得し、追加・更新・削除する。
 * 操作の結果はサーバーのレスポンスを受け取ってから一覧に反映する。
 * タブに戻ったときとオンラインに戻ったとき、操作が失敗したときは、一覧を取得し直してサーバーに合わせる。
 * @returns TODO の一覧の状態と操作
 */
export const useTodos = (): TodosController => {
  const [state, setState] = useState<TodosState>({ status: "loading" });
  const [isFetching, setIsFetching] = useState(true);
  const [isStale, setIsStale] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>();
  const fetchControllerRef = useRef<AbortController>(undefined);
  const hasLoadedRef = useRef(false);
  const lastRevalidatedAtRef = useRef(0);
  const mutationCountRef = useRef(0);
  const pendingMutationsRef = useRef(0);
  const refreshAfterMutationsRef = useRef(false);

  const refreshIfNeeded = () => {
    if (
      !refreshAfterMutationsRef.current ||
      pendingMutationsRef.current > 0 ||
      fetchControllerRef.current
    ) {
      return;
    }
    refreshAfterMutationsRef.current = false;
    void refresh();
  };

  const refresh = async (): Promise<void> => {
    fetchControllerRef.current?.abort();
    const controller = new AbortController();
    fetchControllerRef.current = controller;
    const mutationCountAtStart = mutationCountRef.current;
    setIsFetching(true);
    try {
      const todos = await fetchTodos(controller.signal);
      if (controller.signal.aborted) return;
      setIsStale(false);
      if (mutationCountRef.current !== mutationCountAtStart || pendingMutationsRef.current > 0) {
        refreshAfterMutationsRef.current = true;
        return;
      }
      const apply = () => setState({ status: "success", todos });
      if (hasLoadedRef.current) startTransition(apply);
      else apply();
      hasLoadedRef.current = true;
    } catch {
      if (controller.signal.aborted) return;
      setState((current) => {
        if (current.status === "success") return current;
        return { status: "error", attempts: current.status === "error" ? current.attempts + 1 : 1 };
      });
      setIsStale(true);
    } finally {
      if (fetchControllerRef.current === controller) {
        fetchControllerRef.current = undefined;
        setIsFetching(false);
        refreshIfNeeded();
      }
    }
  };

  const revalidate = useEffectEvent((force: boolean) => {
    if (document.visibilityState !== "visible") return;
    if (fetchControllerRef.current || pendingMutationsRef.current > 0) return;
    const now = Date.now();
    if (!force && now - lastRevalidatedAtRef.current < revalidateInterval) return;
    lastRevalidatedAtRef.current = now;
    void refresh();
  });

  useEffect(() => {
    lastRevalidatedAtRef.current = Date.now();
    void refresh();
    const handleFocus = () => revalidate(false);
    const handleOnline = () => revalidate(true);
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleFocus);
    window.addEventListener("online", handleOnline);
    return () => {
      fetchControllerRef.current?.abort();
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleFocus);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  const updateTodos = (update: (todos: Todo[]) => Todo[]) =>
    startTransition(() =>
      setState((current) =>
        current.status === "success"
          ? { status: "success", todos: update(current.todos) }
          : current,
      ),
    );

  const run = async <T>(
    failureMessage: string,
    action: () => Promise<T>,
  ): Promise<T | undefined> => {
    setErrorMessage(undefined);
    mutationCountRef.current += 1;
    pendingMutationsRef.current += 1;
    try {
      return await action();
    } catch (error) {
      setErrorMessage(error instanceof TodoNotFoundError ? notFoundMessage : failureMessage);
      refreshAfterMutationsRef.current = true;
      return undefined;
    } finally {
      pendingMutationsRef.current -= 1;
      refreshIfNeeded();
    }
  };

  return {
    state,
    isFetching,
    isStale,
    errorMessage,
    dismissError: () => setErrorMessage(undefined),
    refresh,
    add: (input) =>
      run("TODO を追加できませんでした", async () => {
        const created = await createTodo(input);
        updateTodos((todos) => upsert(todos, created));
        return created;
      }),
    update: async (id, patch) =>
      (await run("TODO を更新できませんでした", async () => {
        try {
          const updated = await updateTodo(id, patch);
          updateTodos((todos) => todos.map((todo) => (todo.id === id ? updated : todo)));
          return true;
        } catch (error) {
          if (!isNotFound(error)) throw error;
          updateTodos((todos) => todos.filter((todo) => todo.id !== id));
          throw new TodoNotFoundError();
        }
      })) ?? false,
    remove: async (id) =>
      (await run("TODO を削除できませんでした", async () => {
        await deleteTodoIfExists(id);
        updateTodos((todos) => todos.filter((todo) => todo.id !== id));
        return true;
      })) ?? false,
    removeCompleted: async () =>
      (await run("完了済みの TODO を削除できませんでした", async () => {
        if (state.status !== "success") return true;
        const ids = state.todos.filter((todo) => todo.completed).map((todo) => todo.id);
        const results = await Promise.allSettled(ids.map(deleteTodoIfExists));
        const deletedIds = new Set(ids.filter((_, index) => results[index].status === "fulfilled"));
        updateTodos((todos) => todos.filter((todo) => !deletedIds.has(todo.id)));
        if (deletedIds.size < ids.length) throw new Error("Some todos could not be deleted");
        return true;
      })) ?? false,
  };
};
