import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../slices/todoSlice";
import counterReducer from "../slices/counterSlice";

export const store = configureStore({
  reducer: {
    todos: todosReducer,
    counter: counterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
