import { fn } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { toDateString } from "./dueDate.ts";
import { sampleTodos } from "./sampleTodos.ts";
import TodoItem from "./TodoItem.tsx";
import TodoTable from "./TodoTable.tsx";

const meta = preview.meta({
  component: TodoTable,
  args: {
    children: sampleTodos.map((todo) => (
      <TodoItem
        key={todo.id}
        todo={todo}
        today={toDateString(new Date())}
        onUpdate={fn(async () => true)}
        onDelete={fn(async () => true)}
      />
    )),
  },
});

export const Default = meta.story();
