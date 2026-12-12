import { fn } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { SegmentedControl } from "./index.tsx";

const meta = preview.meta({
  component: SegmentedControl,
  args: {
    "aria-label": "表示する期間",
    items: [
      { id: "day", label: "日" },
      { id: "week", label: "週" },
      { id: "month", label: "月" },
    ],
    defaultValue: "week",
    onChange: fn(),
  },
});

export const Default = meta.story();

export const WithCount = meta.story({
  args: {
    "aria-label": "表示するメール",
    items: [
      { id: "all", label: "すべて", count: 12 },
      { id: "unread", label: "未読", count: 3 },
      { id: "archived", label: "アーカイブ", count: 9 },
    ],
    defaultValue: "all",
  },
});

export const Disabled = meta.story({ args: { isDisabled: true } });
