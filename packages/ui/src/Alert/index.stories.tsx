import preview from "../../.storybook/preview.ts";
import { Button } from "../Button/index.tsx";
import { Alert } from "./index.tsx";

const meta = preview.meta({
  component: Alert,
  args: {
    children: "保存できませんでした",
  },
});

export const Danger = meta.story();

export const Warning = meta.story({
  args: { tone: "warning", children: "最新の状態を取得できませんでした" },
});

export const WithAction = meta.story({
  args: {
    action: (
      <Button variant="ghost" size="small" onPress={() => {}}>
        閉じる
      </Button>
    ),
  },
});

export const LongText = meta.story({
  args: {
    children:
      "とても長いメッセージ。画面の幅に収まらないときにどのように折り返されるかを確認するためのものです",
    action: (
      <Button variant="ghost" size="small" onPress={() => {}}>
        閉じる
      </Button>
    ),
  },
});
