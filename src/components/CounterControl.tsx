import { decrement, increment } from "../slices/counterSlice";
import { useAppDispatch } from "../hooks/reduxHooks";

export const CounterControl = () => {
  const dispatch = useAppDispatch();

  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  return (
    <div>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  );
};
