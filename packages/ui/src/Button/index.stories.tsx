import { fn } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { Button } from "./index.tsx";

const meta = preview.meta({
  component: Button,
  args: {
    children: "ボタン",
    onPress: () => {},
  },
});

export const Secondary = meta.story();

export const Primary = meta.story({ args: { variant: "primary" } });

export const Ghost = meta.story({ args: { variant: "ghost" } });

export const Danger = meta.story({ args: { variant: "danger" } });

export const Small = meta.story({ args: { size: "small" } });

export const Circle = meta.story({
  args: { variant: "ghost", shape: "circle", "aria-label": "操作", children: "⋯" },
});

export const SmallCircle = meta.story({
  args: { variant: "ghost", size: "small", shape: "circle", "aria-label": "操作", children: "⋯" },
});

export const Disabled = meta.story({ args: { variant: "primary", isDisabled: true } });

export const Pending = meta.story({
  args: { variant: "primary", onPress: fn(() => new Promise<void>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "ボタン" }));
  },
});
