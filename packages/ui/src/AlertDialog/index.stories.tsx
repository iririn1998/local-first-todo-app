import { fn, screen } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { Button } from "../Button/index.tsx";
import { Modal } from "../Modal/index.tsx";
import { AlertDialog } from "./index.tsx";

const meta = preview.meta({
  component: AlertDialog,
  args: {
    title: "タスクを削除しますか？",
    children: "「企画書のレビューを依頼する」を削除します。この操作は取り消せません。",
    confirmLabel: "削除",
    variant: "danger",
    defaultOpen: true,
    onConfirm: fn(),
  },
});

export const Default = meta.story();

export const Primary = meta.story({
  args: {
    title: "変更を公開しますか？",
    children: "公開すると、すべてのメンバーに変更が表示されます。",
    confirmLabel: "公開",
    variant: "primary",
  },
});

export const Confirming = meta.story({
  args: { onConfirm: fn(() => new Promise<void>(() => {})) },
  play: async ({ userEvent }) => {
    await userEvent.click(await screen.findByRole("button", { name: "削除" }));
  },
});

export const WithTrigger = meta.story({
  args: { defaultOpen: undefined },
  render: (args) => (
    <Modal.Trigger>
      <Button variant="danger">削除</Button>
      <AlertDialog {...args} />
    </Modal.Trigger>
  ),
});
