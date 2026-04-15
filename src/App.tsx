import { AddTodo } from "./components/AddTodo";
import { CounterControl } from "./components/CounterControl";
import { CounterDisplay } from "./components/CounterDisplay";
import { TodoList } from "./components/TodoList";

export default function App() {
  return (
    <div>
      <h1>Redux connected</h1>
      <CounterDisplay />
      <CounterControl />
      <div>
        <AddTodo />
        <TodoList />
      </div>
    </div>
  );
}
