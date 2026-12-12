import { AlertDialog, Badge, Button, Checkbox, Menu, Modal, Table } from "@packages/ui";
import { useState, useTransition } from "react";
import type { Todo, TodoPatch } from "../api/todos.ts";
import { formatDueDate, getDueStatus } from "./dueDate.ts";
import { priorityLabels, priorityTones } from "./priority.ts";
import TodoEditor from "./TodoEditor.tsx";
import styles from "./TodoItem.module.css";

type TodoItemProps = {
  /** 表示する TODO */
  todo: Todo;
  /** `YYYY-MM-DD` 形式の今日の日付。期限切れかどうかの判定に使う */
  today: string;
  /** TODO を更新するときに呼ばれる。成功したら true を返す */
  onUpdate: (id: string, patch: TodoPatch) => Promise<boolean>;
  /** TODO を削除するときに呼ばれる。成功したら true を返す */
  onDelete: (id: string) => Promise<boolean>;
  /** 一覧の操作（選択した TODO の一括削除など）でこの TODO を削除している最中なら true */
  removing?: boolean;
  /** 追加された直後なら true。行を一時的に強調し、画面内までスクロールする */
  highlighted?: boolean;
};

type DueDateProps = {
  /** `YYYY-MM-DD` 形式の期限日。期限なしなら null */
  dueDate: string | null;
  /** `YYYY-MM-DD` 形式の今日の日付 */
  today: string;
  /** 完了済みなら true。期限切れなどの状態を出さない */
  completed: boolean;
};

const DueDate = ({ dueDate, today, completed }: DueDateProps) => {
  if (dueDate === null) {
    return (
      <span className={styles.due}>
        <span aria-hidden="true">—</span>
        <span className="visually-hidden">なし</span>
      </span>
    );
  }
  const status = completed ? undefined : getDueStatus(dueDate, today);
  return (
    <span className={styles.due} data-status={status}>
      {status === "today" ? "今日" : formatDueDate(dueDate, today)}
      {status === "overdue" && <span className={styles.overdue}>期限切れ</span>}
    </span>
  );
};

/**
 * TODO の一覧の表の 1 行。先頭のチェックボックスで行を選ぶ。
 * 行の端の完了ボタンで完了にし、編集・削除・未完了に戻す操作はその右のメニューから行う。
 * 編集はモーダルで行い、削除は確認のダイアログを挟む。
 * サーバーの応答を待っている間は、操作した場所に処理中の表示を出し、同じ行への操作を受け付けない
 */
const TodoItem = ({
  todo,
  today,
  onUpdate,
  onDelete,
  removing = false,
  highlighted = false,
}: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [isToggling, startToggling] = useTransition();
  const [isDeleting, startDeleting] = useTransition();
  const isRemoving = isDeleting || removing;
  const isBusy = isToggling || isRemoving;

  const toggle = async (completed: boolean) => {
    const updating = onUpdate(todo.id, { completed });
    startToggling(async () => {
      await updating;
    });
    await updating;
  };

  const remove = async () => {
    const deleting = onDelete(todo.id);
    startDeleting(async () => {
      await deleting;
    });
    await deleting;
  };

  return (
    <Table.Row
      ref={(row) => {
        if (!row || !highlighted) return;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        row.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
      }}
      id={todo.id}
      data-removing={isRemoving || undefined}
      isHighlighted={highlighted}
    >
      <Table.Cell>
        <span className={styles.check}>
          <Checkbox slot="selection" />
        </span>
      </Table.Cell>
      <Table.Cell>
        <div className={styles.summary}>
          <p className={styles.title}>{todo.title}</p>
          {todo.description && <p className={styles.description}>{todo.description}</p>}
        </div>
      </Table.Cell>
      <Table.Cell>
        <span className={styles.priority}>
          <Badge tone={priorityTones[todo.priority]}>{priorityLabels[todo.priority]}</Badge>
        </span>
      </Table.Cell>
      <Table.Cell>
        <DueDate dueDate={todo.dueDate} today={today} completed={todo.completed} />
      </Table.Cell>
      <Table.Cell>
        <div className={styles.actions}>
          {!todo.completed && (
            <Button
              size="small"
              aria-label={`「${todo.title}」を完了にする`}
              isDisabled={isRemoving}
              onPress={() => toggle(true)}
            >
              完了
            </Button>
          )}
          <Menu.Trigger>
            <Button
              variant="ghost"
              size="small"
              shape="circle"
              aria-label={`「${todo.title}」の操作`}
              isDisabled={isBusy}
            >
              ⋯
            </Button>
            <Menu>
              <Menu.Item onAction={() => setIsEditing(true)}>編集</Menu.Item>
              {todo.completed && (
                <Menu.Item onAction={() => void toggle(false)}>未完了に戻す</Menu.Item>
              )}
              <Menu.Item variant="danger" onAction={() => setIsConfirmingDelete(true)}>
                削除
              </Menu.Item>
            </Menu>
          </Menu.Trigger>
        </div>
        <Modal title="TODO の編集" isOpen={isEditing} onOpenChange={setIsEditing}>
          {({ close }) => (
            <TodoEditor
              initialDraft={{
                title: todo.title,
                description: todo.description,
                priority: todo.priority,
                dueDate: todo.dueDate,
              }}
              submitLabel="保存"
              autoFocus
              onSubmit={async (draft) => {
                const succeeded = await onUpdate(todo.id, draft);
                if (succeeded) close();
                return succeeded;
              }}
              onCancel={close}
            />
          )}
        </Modal>
        <AlertDialog
          title="TODO を削除しますか？"
          confirmLabel="削除"
          variant="danger"
          isOpen={isConfirmingDelete}
          onOpenChange={setIsConfirmingDelete}
          onConfirm={remove}
        >
          「{todo.title}」を削除します。この操作は取り消せません。
        </AlertDialog>
      </Table.Cell>
    </Table.Row>
  );
};

export default TodoItem;
