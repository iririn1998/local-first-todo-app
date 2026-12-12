import { fn } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { Button } from "../Button/index.tsx";
import { ActionBar } from "./index.tsx";

const meta = preview.meta({
  component: ActionBar,
  args: {
    isOpen: true,
    label: "3 件を選択中",
    children: (
      <>
        <Button variant="ghost" size="small" onPress={fn()}>
          選択を解除
        </Button>
        <Button size="small" onPress={fn()}>
          完了にする
        </Button>
        <Button variant="danger" size="small" onPress={fn()}>
          削除
        </Button>
      </>
    ),
  },
});

export const Default = meta.story();

export const Closed = meta.story({ args: { isOpen: false } });
