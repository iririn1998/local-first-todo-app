import { Button, Select, TextField } from "@packages/ui";
import { type SubmitEvent, useState, useTransition } from "react";
import type { Priority } from "../api/todos.ts";
import { priorities, priorityLabels } from "./priority.ts";
import styles from "./TodoEditor.module.css";

/** TODO のフォームで入力する項目 */
export type TodoDraft = {
  /** タイトル。前後の空白を除いて送信する */
  title: string;
  /** メモ。前後の空白を除いて送信する */
  description: string;
  /** 優先度 */
  priority: Priority;
  /** `YYYY-MM-DD` 形式の期限日。期限なしなら null */
  dueDate: string | null;
};

type TodoEditorProps = {
  /** 入力欄の初期値。省略すると空のフォームになる */
  initialDraft?: TodoDraft;
  /** 送信ボタンのラベル */
  submitLabel: string;
  /** 送信時に呼ばれる。true を返すとフォームを初期値に戻す */
  onSubmit: (draft: TodoDraft) => Promise<boolean>;
  /** 指定するとキャンセルボタンを表示し、押したときに呼ばれる */
  onCancel?: () => void;
  /** 表示したときにタイトルの入力欄にフォーカスする */
  autoFocus?: boolean;
  /** 送信できないなら true。入力はできる */
  submitDisabled?: boolean;
};

const emptyDraft: TodoDraft = { title: "", description: "", priority: "medium", dueDate: null };

const priorityItems = priorities.map((priority) => ({
  id: priority,
  label: priorityLabels[priority],
}));

/** TODO を作成・編集するフォーム */
const TodoEditor = ({
  initialDraft = emptyDraft,
  submitLabel,
  onSubmit,
  onCancel,
  autoFocus,
  submitDisabled = false,
}: TodoEditorProps) => {
  const [draft, setDraft] = useState(initialDraft);
  const [isPending, startTransition] = useTransition();
  const hasTitle = draft.title.trim() !== "";

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hasTitle || submitDisabled || isPending) return;
    startTransition(async () => {
      const succeeded = await onSubmit({
        title: draft.title.trim(),
        description: draft.description.trim(),
        priority: draft.priority,
        dueDate: draft.dueDate,
      });
      if (succeeded) setDraft(initialDraft);
    });
  };

  return (
    <form className={styles.editor} aria-busy={isPending} onSubmit={handleSubmit}>
      <TextField
        aria-label="タイトル"
        placeholder="やることを入力"
        isRequired
        autoFocus={autoFocus}
        isReadOnly={isPending}
        value={draft.title}
        onChange={(title) => setDraft({ ...draft, title })}
      />
      <TextField
        aria-label="メモ"
        placeholder="メモ（任意）"
        multiline
        rows={2}
        isReadOnly={isPending}
        value={draft.description}
        onChange={(description) => setDraft({ ...draft, description })}
      />
      <div className={styles.footer}>
        <div className={styles.fields}>
          <Select
            label="優先度"
            labelPosition="side"
            items={priorityItems}
            isDisabled={isPending}
            value={draft.priority}
            onChange={(priority) => setDraft({ ...draft, priority })}
          />
          <TextField
            label="期限"
            labelPosition="side"
            type="date"
            isReadOnly={isPending}
            value={draft.dueDate ?? ""}
            onChange={(dueDate) => setDraft({ ...draft, dueDate: dueDate || null })}
          />
        </div>
        <div className={styles.actions}>
          {onCancel && (
            <Button isDisabled={isPending} onPress={onCancel}>
              キャンセル
            </Button>
          )}
          <Button type="submit" variant="primary" isDisabled={!hasTitle || submitDisabled}>
            {submitLabel}
          </Button>
        </div>
      </div>
    </form>
  );
};

export default TodoEditor;
