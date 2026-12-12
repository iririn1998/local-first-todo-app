import preview from "../../.storybook/preview.ts";
import { Badge } from "./index.tsx";

const meta = preview.meta({
  component: Badge,
  args: {
    children: "下書き",
  },
});

export const Neutral = meta.story();

export const Warning = meta.story({ args: { tone: "warning", children: "確認待ち" } });

export const Danger = meta.story({ args: { tone: "danger", children: "エラー" } });
