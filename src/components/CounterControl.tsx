import { increment } from "../slices/counterSlice";
import { useAppDispatch } from "../hooks/reduxHooks";

export const CounterControl = () => {
  const dispatch = useAppDispatch();

  const handleIncrement = () => {
    dispatch(increment());
  };

  return <button onClick={handleIncrement}>Increment</button>;
};
