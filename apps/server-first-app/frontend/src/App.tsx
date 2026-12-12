import TodoPage from "./todos/TodoPage.tsx";
import { useTodos } from "./todos/useTodos.ts";

/** アプリのルートコンポーネント */
const App = () => {
  const todos = useTodos();
  return <TodoPage {...todos} />;
};

export default App;
