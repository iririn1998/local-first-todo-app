import preview from "../../.storybook/preview.ts";
import { Button } from "../Button/index.tsx";
import { EmptyState } from "./index.tsx";

const meta = preview.meta({
  component: EmptyState,
  args: {
    children: "まだ何もありません",
  },
});

export const Default = meta.story();

export const WithTitle = meta.story({
  args: {
    title: "読み込めませんでした",
    children: "サーバーに接続できませんでした。時間をおいてもう一度お試しください",
  },
});

export const WithAction = meta.story({
  args: {
    title: "読み込めませんでした",
    children: "サーバーに接続できませんでした。時間をおいてもう一度お試しください",
    role: "alert",
    action: <Button onPress={() => {}}>再読み込み</Button>,
  },
});
