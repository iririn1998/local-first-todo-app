import preview from "../../.storybook/preview.ts";
import { Button } from "../Button/index.tsx";
import { TextField } from "../TextField/index.tsx";
import { Modal } from "./index.tsx";

const meta = preview.meta({
  component: Modal,
  subcomponents: { "Modal.Trigger": Modal.Trigger },
  args: {
    title: "タスクの追加",
    defaultOpen: true,
    children: ({ close }) => (
      <>
        <TextField label="タイトル" autoFocus />
        <Button variant="primary" onPress={close}>
          追加
        </Button>
      </>
    ),
  },
});

export const Default = meta.story();

export const WithTrigger = meta.story({
  args: { defaultOpen: undefined },
  render: (args) => (
    <Modal.Trigger>
      <Button>タスクを追加</Button>
      <Modal {...args} />
    </Modal.Trigger>
  ),
});
