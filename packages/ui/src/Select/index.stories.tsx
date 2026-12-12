import { fn } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { Select } from "./index.tsx";

const meta = preview.meta({
  component: Select,
  args: {
    label: "並び順",
    items: [
      { id: "newest", label: "新しい順" },
      { id: "oldest", label: "古い順" },
      { id: "name", label: "名前順" },
    ],
    defaultValue: "newest",
    onChange: fn(),
  },
});

export const Default = meta.story();

export const SideLabel = meta.story({ args: { labelPosition: "side" } });

export const Placeholder = meta.story({
  args: { defaultValue: undefined, placeholder: "選択してください" },
});

export const Disabled = meta.story({ args: { isDisabled: true } });

export const Open = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button"));
  },
});
