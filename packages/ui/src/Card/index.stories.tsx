import preview from "../../.storybook/preview.ts";
import { Card } from "./index.tsx";

const meta = preview.meta({
  component: Card,
  args: {
    children: "カードの内容",
  },
});

export const Default = meta.story();

export const NoPadding = meta.story({ args: { padding: "none" } });
