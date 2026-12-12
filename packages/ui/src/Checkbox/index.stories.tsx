import { fn } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { Checkbox } from "./index.tsx";

const meta = preview.meta({
  component: Checkbox,
  args: {
    children: "利用規約に同意する",
    onChange: () => {},
  },
});

export const Default = meta.story();

export const Selected = meta.story({ args: { defaultSelected: true } });

export const WithoutLabel = meta.story({
  args: { children: undefined, "aria-label": "利用規約に同意する" },
});

export const Disabled = meta.story({ args: { isDisabled: true } });

export const Pending = meta.story({
  args: { onChange: fn(() => new Promise<void>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox"));
  },
});
