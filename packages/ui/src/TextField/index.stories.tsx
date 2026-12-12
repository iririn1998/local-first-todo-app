import { fn } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { TextField } from "./index.tsx";

const meta = preview.meta({
  component: TextField,
  args: {
    label: "名前",
    placeholder: "山田 太郎",
    onChange: fn(),
  },
});

export const Default = meta.story();

export const SideLabel = meta.story({ args: { labelPosition: "side" } });

export const WithoutLabel = meta.story({
  args: { label: undefined, "aria-label": "検索", placeholder: "キーワードを入力" },
});

export const Multiline = meta.story({
  args: { label: "メモ", placeholder: "メモ（任意）", multiline: true, rows: 3 },
});

export const DateInput = meta.story({
  args: { label: "日付", labelPosition: "side", type: "date", placeholder: undefined },
});

export const Disabled = meta.story({ args: { isDisabled: true } });
