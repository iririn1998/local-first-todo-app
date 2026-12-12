import { fn, screen, within } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { createSampleTodo } from "./sampleTodos.ts";
import TodoItem from "./TodoItem.tsx";
import TodoTable from "./TodoTable.tsx";

const todo = createSampleTodo({
  id: "5f2b7c1e-0d2a-4c3b-9a51-1f0e8d6c7b01",
  title: "企画書のレビューを依頼する",
  description: "第 3 章の数値を更新してから送る",
  priority: "high",
  dueDate: "2026-12-15",
});

const meta = preview.meta({
  component: TodoItem,
  args: {
    todo,
    today: "2026-12-10",
    onUpdate: fn(async () => true),
    onDelete: fn(async () => true),
  },
  decorators: [
    (Story) => (
      <TodoTable>
        <Story />
      </TodoTable>
    ),
  ],
});

export const Default = meta.story();

export const TitleOnly = meta.story({
  args: {
    todo: createSampleTodo({
      id: "5f2b7c1e-0d2a-4c3b-9a51-1f0e8d6c7b03",
      title: "牛乳と卵を買う",
      priority: "low",
    }),
  },
});

export const DueToday = meta.story({
  args: { todo: { ...todo, dueDate: "2026-12-10" } },
});

export const Overdue = meta.story({
  args: { todo: { ...todo, dueDate: "2026-12-08" } },
});

export const NextYear = meta.story({
  args: { todo: { ...todo, dueDate: "2027-01-05" } },
});

export const Completed = meta.story({
  args: { todo: { ...todo, completed: true, dueDate: "2026-12-08" } },
});

export const LongText = meta.story({
  args: {
    todo: createSampleTodo({
      id: "5f2b7c1e-0d2a-4c3b-9a51-1f0e8d6c7b06",
      title:
        "とても長いタイトルの TODO。画面の幅に収まらないときにどのように折り返されるかを確認するためのものです",
      description:
        "1 行目のメモ\n2 行目のメモ\nhttps://example.com/a/very/long/url/that/does/not/break",
    }),
  },
});

export const Highlighted = meta.story({ args: { highlighted: true } });

export const BulkRemoving = meta.story({ args: { removing: true } });

export const Selected = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole("checkbox", { name: /企画書のレビューを依頼する/ }),
    );
  },
});

export const Completing = meta.story({
  args: { onUpdate: fn(() => new Promise<never>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: /を完了にする$/ }));
  },
});

export const MenuOpen = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: /の操作$/ }));
  },
});

export const DeleteConfirmation = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: /の操作$/ }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "削除" }));
  },
});

export const Deleting = meta.story({
  args: { onDelete: fn(() => new Promise<never>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: /の操作$/ }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "削除" }));
    await userEvent.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "削除" }),
    );
  },
});

export const EditDialog = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: /の操作$/ }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "編集" }));
  },
});

export const Saving = meta.story({
  args: { onUpdate: fn(() => new Promise<never>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: /の操作$/ }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "編集" }));
    await userEvent.click(await screen.findByRole("button", { name: "保存" }));
  },
});
