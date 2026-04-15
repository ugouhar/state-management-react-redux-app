import { useState } from "react";
import { useAddTodoMutation } from "../services/todosApi";

export const AddTodo = () => {
  const [title, setTitle] = useState("");

  const [addTodo, { isError, isLoading }] = useAddTodoMutation();

  const handleAddTodo = () => {
    addTodo({ title, completed: false });
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  return (
    <div>
      <input value={title} onChange={handleOnChange} />
      <button onClick={handleAddTodo} disabled={isLoading}>
        Add
      </button>
      {isError && <p>Something went wrong.</p>}
    </div>
  );
};
