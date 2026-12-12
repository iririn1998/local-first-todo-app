import { fn, screen, within } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { createSampleTodo, sampleTodos } from "./sampleTodos.ts";
import TodoPage from "./TodoPage.tsx";

const waitForever = () => new Promise<never>(() => {});

const meta = preview.meta({
  component: TodoPage,
  args: {
    state: { status: "success", todos: sampleTodos },
    isFetching: false,
    isStale: false,
    errorMessage: undefined,
    dismissError: fn(),
    refresh: fn(async () => {}),
    add: fn(async (input) => createSampleTodo({ ...input, id: crypto.randomUUID() })),
    update: fn(async () => true),
    remove: fn(async () => true),
    removeCompleted: fn(async () => true),
  },
  parameters: {
    layout: "fullscreen",
  },
});

export const Default = meta.story();

export const Empty = meta.story({
  args: { state: { status: "success", todos: [] } },
});

export const Loading = meta.story({
  args: { state: { status: "loading" }, isFetching: true },
});

export const LoadError = meta.story({
  args: { state: { status: "error", attempts: 1 } },
});

export const LoadErrorAfterRetries = meta.story({
  args: { state: { status: "error", attempts: 3 } },
});

export const Retrying = meta.story({
  args: { state: { status: "error", attempts: 1 }, isFetching: true },
});

export const Syncing = meta.story({
  args: { isFetching: true },
});

export const Stale = meta.story({
  args: { isStale: true },
});

export const ActionError = meta.story({
  args: { errorMessage: "TODO を追加できませんでした" },
});

export const AddDialog = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "TODO を追加" }));
  },
});

export const Adding = meta.story({
  args: { add: fn(waitForever) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "TODO を追加" }));
    await userEvent.type(await screen.findByRole("textbox", { name: "タイトル" }), "牛乳を買う");
    await userEvent.click(screen.getByRole("button", { name: "追加" }));
  },
});

export const SelectingTodos = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole("checkbox", { name: /企画書のレビューを依頼する/ }),
    );
    await userEvent.click(await canvas.findByRole("checkbox", { name: /請求書を発行する/ }));
  },
});

export const CompletingSelected = meta.story({
  args: { update: fn(waitForever) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole("checkbox", { name: /企画書のレビューを依頼する/ }),
    );
    await userEvent.click(await canvas.findByRole("checkbox", { name: /請求書を発行する/ }));
    await userEvent.click(canvas.getByRole("button", { name: "完了にする" }));
  },
});

export const RemovingCompleted = meta.story({
  args: { removeCompleted: fn(waitForever) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: /完了済み/ }));
    await userEvent.click(await canvas.findByRole("button", { name: "完了済みを削除" }));
    await userEvent.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "削除" }),
    );
  },
});

export const DeletingSelected = meta.story({
  args: { remove: fn(waitForever) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole("checkbox", { name: /企画書のレビューを依頼する/ }),
    );
    await userEvent.click(await canvas.findByRole("checkbox", { name: /請求書を発行する/ }));
    await userEvent.click(canvas.getByRole("button", { name: "削除" }));
    await userEvent.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "削除" }),
    );
  },
});
