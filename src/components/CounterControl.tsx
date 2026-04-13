import { useDispatch } from "react-redux";
import { increment } from "../slices/counterSlice";

export const CounterControl = () => {
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch(increment());
  };

  return <button onClick={handleIncrement}>Increment</button>;
};
