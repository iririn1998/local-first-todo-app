import preview from "../../.storybook/preview.ts";
import TodoListSkeleton from "./TodoListSkeleton.tsx";

const meta = preview.meta({
  component: TodoListSkeleton,
  args: {
    visible: true,
  },
});

export const Default = meta.story();
