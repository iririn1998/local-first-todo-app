import { fn } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import TodoFilter from "./TodoFilter.tsx";

const meta = preview.meta({
  component: TodoFilter,
  args: {
    value: "active",
    counts: { active: 4, completed: 1 },
    onChange: fn(),
  },
});

export const Active = meta.story();

export const Completed = meta.story({ args: { value: "completed" } });
