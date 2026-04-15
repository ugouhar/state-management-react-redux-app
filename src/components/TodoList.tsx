import { useState } from "react";
import { useGetTodosQuery } from "../services/todosApi";

export const TodoList = () => {
  const [shouldFetch, setShouldFetch] = useState(false);

  const { data, isError, isLoading } = useGetTodosQuery(undefined, {
    skip: !shouldFetch,
  });

  const handleLoadTodos = () => {
    setShouldFetch(true);
  };

  return (
    <div>
      <ul>
        {data?.slice(0, 10).map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
      <button onClick={handleLoadTodos} disabled={isLoading}>
        {isLoading ? "Loading..." : "Load todos"}
      </button>
      {isError && <p>Something went wrong.</p>}
    </div>
  );
};
