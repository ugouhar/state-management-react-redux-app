import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../slices/todoSlice";
import counterReducer from "../slices/counterSlice";

export const store = configureStore({
  reducer: {
    todos: todosReducer,
    counter: counterReducer,
  },
});
