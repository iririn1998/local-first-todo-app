import { ActionBar, Alert, AlertDialog, Button, EmptyState, Modal, Spinner } from "@packages/ui";
import { useEffect, useState, useTransition, ViewTransition } from "react";
import type { Todo, TodoPatch } from "../api/todos.ts";
import { useDelayedPending } from "../ui/useDelayedPending.ts";
import { toDateString } from "./dueDate.ts";
import TodoEditor, { type TodoDraft } from "./TodoEditor.tsx";
import TodoFilter, { type Filter } from "./TodoFilter.tsx";
import TodoItem from "./TodoItem.tsx";
import TodoListSkeleton from "./TodoListSkeleton.tsx";
import styles from "./TodoPage.module.css";
import TodoTable from "./TodoTable.tsx";
import type { TodosController } from "./useTodos.ts";

const matchesFilter = (todo: Todo, filter: Filter): boolean => {
  switch (filter) {
    case "active":
      return !todo.completed;
    case "completed":
      return todo.completed;
  }
};

const noTodosMessage = "TODO はまだありません。「TODO を追加」から追加しましょう";

const emptyMessages: Readonly<Record<Filter, string>> = {
  active: "未完了の TODO はありません",
  completed: "完了済みの TODO はありません",
};

type DeleteTarget = "selected" | "completed";

const deleteConfirmations: Readonly<
  Record<DeleteTarget, { title: string; describe: (count: number) => string }>
> = {
  selected: {
    title: "選択した TODO を削除しますか？",
    describe: (count) => `選択した ${count} 件の TODO を削除します。この操作は取り消せません。`,
  },
  completed: {
    title: "完了済みの TODO を削除しますか？",
    describe: (count) => `完了済みの TODO ${count} 件を削除します。この操作は取り消せません。`,
  },
};

const updateAnnouncement = (title: string, patch: TodoPatch): string => {
  if (patch.completed === undefined) return `「${title}」を保存しました`;
  return patch.completed ? `「${title}」を完了にしました` : `「${title}」を未完了に戻しました`;
};

type LoadErrorProps = {
  attempts: number;
  onRetry: () => Promise<void>;
};

const LoadError = ({ attempts, onRetry }: LoadErrorProps) => (
  <EmptyState
    role="alert"
    title="TODO を読み込めませんでした"
    action={<Button onPress={onRetry}>再読み込み</Button>}
  >
    {attempts > 1
      ? `再試行しましたが、サーバーに接続できませんでした（${attempts} 回目）`
      : "サーバーに接続できませんでした。サーバーが起動しているか確認してください"}
  </EmptyState>
);

type SyncStatusProps = {
  isFetching: boolean;
  isStale: boolean;
  onRetry: () => Promise<void>;
};

const SyncStatus = ({ isFetching, isStale, onRetry }: SyncStatusProps) => {
  const showSyncing = useDelayedPending(isFetching, { delay: 300, minDuration: 600 });

  if (isStale) {
    return (
      <div className={styles.sync} data-stale>
        <span>最新の状態を取得できませんでした</span>
        <Button variant="ghost" size="small" onPress={onRetry}>
          再試行
        </Button>
      </div>
    );
  }
  if (showSyncing) {
    return (
      <div className={styles.sync}>
        <Spinner size="small" />
        <span>同期中</span>
      </div>
    );
  }
  return null;
};

/**
 * TODO アプリの画面。サーバーとのやり取りは {@link TodosController} を通して行う。
 * 読み込み中はすぐに終わればなにも出さず、長引けば一覧と同じ形のスケルトンを表示する
 */
const TodoPage = ({
  state,
  isFetching,
  isStale,
  errorMessage,
  dismissError,
  refresh,
  add,
  update,
  remove,
  removeCompleted,
}: TodosController) => {
  const isLoading = state.status === "loading";
  const showSkeleton = useDelayedPending(isLoading, { delay: 200, minDuration: 600 });
  const isSlow = useDelayedPending(isLoading, { delay: 3_000, minDuration: 0 });
  const [filter, setFilter] = useState<Filter>("active");
  const [today] = useState(() => toDateString(new Date()));
  const [highlightedId, setHighlightedId] = useState<string>();
  const [announcement, setAnnouncement] = useState("");
  const [isRemovingCompleted, startRemovingCompleted] = useTransition();
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(new Set());
  const [isDeletingSelected, startDeletingSelected] = useTransition();
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    target: DeleteTarget;
    count: number;
  }>({ target: "selected", count: 0 });
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const todos = state.status === "success" ? state.todos : [];
  const visibleTodos = todos.filter((todo) => matchesFilter(todo, filter));
  const selectedTodos = visibleTodos.filter((todo) => selectedIds.has(todo.id));
  const counts: Record<Filter, number> = {
    active: todos.filter((todo) => matchesFilter(todo, "active")).length,
    completed: todos.filter((todo) => matchesFilter(todo, "completed")).length,
  };
  const showsSummary = filter === "active" || counts.completed > 0;
  const titleOf = (id: string) => todos.find((todo) => todo.id === id)?.title ?? "TODO";

  useEffect(() => {
    if (highlightedId === undefined) return;
    const timer = setTimeout(() => setHighlightedId(undefined), 2_000);
    return () => clearTimeout(timer);
  }, [highlightedId]);

  const changeFilter = (next: Filter) => {
    setFilter(next);
    setSelectedIds(new Set());
  };

  const handleAdd = async (draft: TodoDraft) => {
    const created = await add(draft);
    if (!created) return false;
    if (filter === "completed") changeFilter("active");
    setHighlightedId(created.id);
    setAnnouncement(`「${created.title}」を追加しました`);
    return true;
  };

  const handleUpdate = async (id: string, patch: TodoPatch) => {
    const title = patch.title ?? titleOf(id);
    const succeeded = await update(id, patch);
    if (succeeded) setAnnouncement(updateAnnouncement(title, patch));
    return succeeded;
  };

  const handleDelete = async (id: string) => {
    const title = titleOf(id);
    const succeeded = await remove(id);
    if (succeeded) setAnnouncement(`「${title}」を削除しました`);
    return succeeded;
  };

  const confirmDelete = (target: DeleteTarget, count: number) => {
    setDeleteConfirmation({ target, count });
    setIsConfirmingDelete(true);
  };

  const handleRemoveCompleted = async () => {
    const count = counts.completed;
    const removing = removeCompleted();
    startRemovingCompleted(async () => {
      await removing;
    });
    if (await removing) setAnnouncement(`完了済みの TODO を ${count} 件削除しました`);
  };

  const handleToggleSelected = async () => {
    const completed = filter === "active";
    const results = await Promise.all(selectedTodos.map(({ id }) => update(id, { completed })));
    const count = results.filter(Boolean).length;
    setSelectedIds(new Set());
    if (count === 0) return;
    setAnnouncement(
      completed ? `${count} 件の TODO を完了にしました` : `${count} 件の TODO を未完了に戻しました`,
    );
  };

  const handleDeleteSelected = async () => {
    const deleting = Promise.all(selectedTodos.map(({ id }) => remove(id)));
    startDeletingSelected(async () => {
      await deleting;
    });
    const count = (await deleting).filter(Boolean).length;
    setSelectedIds(new Set());
    if (count > 0) setAnnouncement(`${count} 件の TODO を削除しました`);
  };

  const listStatus = isLoading || showSkeleton ? "loading" : state.status;
  const loadingMessage = isSlow
    ? "TODO の読み込みに時間がかかっています"
    : "TODO を読み込んでいます";
  const liveMessage = isLoading ? loadingMessage : announcement;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.heading}>TODO</h1>
        <Modal.Trigger>
          <Button variant="primary" isDisabled={state.status !== "success"}>
            TODO を追加
          </Button>
          <Modal title="TODO の追加">
            {({ close }) => (
              <TodoEditor
                submitLabel="追加"
                submitDisabled={state.status !== "success"}
                autoFocus
                onSubmit={async (draft) => {
                  const succeeded = await handleAdd(draft);
                  if (succeeded) close();
                  return succeeded;
                }}
                onCancel={close}
              />
            )}
          </Modal>
        </Modal.Trigger>
      </header>
      <main className={styles.main}>
        {errorMessage && (
          <Alert
            action={
              <Button variant="ghost" size="small" onPress={dismissError}>
                閉じる
              </Button>
            }
          >
            {errorMessage}
          </Alert>
        )}
        <section
          className={styles.card}
          aria-label="TODO の一覧"
          aria-busy={isLoading || isFetching}
        >
          {listStatus === "loading" && (
            <>
              <TodoListSkeleton visible={showSkeleton} />
              {isSlow && (
                <p className={styles.slow}>
                  <Spinner size="small" />
                  サーバーの応答に時間がかかっています
                </p>
              )}
            </>
          )}
          {listStatus === "error" && state.status === "error" && (
            <LoadError attempts={state.attempts} onRetry={refresh} />
          )}
          {listStatus === "success" && (
            <div className={styles.board}>
              <div className={styles.toolbar}>
                <TodoFilter value={filter} counts={counts} onChange={changeFilter} />
                <SyncStatus isFetching={isFetching} isStale={isStale} onRetry={refresh} />
              </div>
              {visibleTodos.length === 0 ? (
                <EmptyState>
                  {todos.length === 0 ? noTodosMessage : emptyMessages[filter]}
                </EmptyState>
              ) : (
                <ViewTransition>
                  <TodoTable
                    selectedKeys={new Set(selectedTodos.map(({ id }) => id))}
                    onSelectionChange={(keys) =>
                      setSelectedIds(
                        new Set(
                          keys === "all" ? visibleTodos.map(({ id }) => id) : [...keys].map(String),
                        ),
                      )
                    }
                  >
                    {visibleTodos.map((todo) => (
                      <TodoItem
                        key={todo.id}
                        todo={todo}
                        today={today}
                        removing={
                          (isRemovingCompleted && todo.completed) ||
                          (isDeletingSelected && selectedIds.has(todo.id))
                        }
                        highlighted={todo.id === highlightedId}
                        onUpdate={handleUpdate}
                        onDelete={handleDelete}
                      />
                    ))}
                  </TodoTable>
                </ViewTransition>
              )}
              {showsSummary && (
                <div className={styles.summary}>
                  {filter === "active" && <p>残り {counts.active} 件</p>}
                  {filter === "completed" && counts.completed > 0 && (
                    <div className={styles.actions}>
                      <Button
                        variant="danger"
                        size="small"
                        onPress={() => confirmDelete("completed", counts.completed)}
                      >
                        完了済みを削除
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
        <div className={styles.actionBar}>
          <ActionBar isOpen={selectedTodos.length > 0} label={`${selectedTodos.length} 件を選択中`}>
            <Button variant="ghost" size="small" onPress={() => setSelectedIds(new Set())}>
              選択を解除
            </Button>
            <Button size="small" onPress={handleToggleSelected}>
              {filter === "active" ? "完了にする" : "未完了に戻す"}
            </Button>
            <Button
              variant="danger"
              size="small"
              onPress={() => confirmDelete("selected", selectedTodos.length)}
            >
              削除
            </Button>
          </ActionBar>
        </div>
        <AlertDialog
          title={deleteConfirmations[deleteConfirmation.target].title}
          confirmLabel="削除"
          variant="danger"
          isOpen={isConfirmingDelete}
          onOpenChange={setIsConfirmingDelete}
          onConfirm={
            deleteConfirmation.target === "selected" ? handleDeleteSelected : handleRemoveCompleted
          }
        >
          {deleteConfirmations[deleteConfirmation.target].describe(deleteConfirmation.count)}
        </AlertDialog>
        <p className="visually-hidden" role="status">
          {liveMessage}
        </p>
      </main>
    </div>
  );
};

export default TodoPage;
