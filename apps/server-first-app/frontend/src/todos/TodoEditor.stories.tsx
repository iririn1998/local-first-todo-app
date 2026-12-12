import { fn } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { daysFromToday } from "./dueDate.ts";
import TodoEditor from "./TodoEditor.tsx";

const meta = preview.meta({
  component: TodoEditor,
  args: {
    submitLabel: "追加",
    onSubmit: fn(async () => true),
  },
});

export const Create = meta.story();

export const Edit = meta.story({
  args: {
    submitLabel: "保存",
    initialDraft: {
      title: "企画書のレビューを依頼する",
      description: "第 3 章の数値を更新してから送る",
      priority: "high",
      dueDate: daysFromToday(3),
    },
    onCancel: fn(),
  },
});

export const SubmitDisabled = meta.story({ args: { submitDisabled: true } });

export const Submitting = meta.story({
  args: { onSubmit: fn(() => new Promise<never>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "タイトル" }), "牛乳を買う");
    await userEvent.click(canvas.getByRole("button", { name: "追加" }));
  },
});
