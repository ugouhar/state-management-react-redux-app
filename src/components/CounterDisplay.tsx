import { useAppSelector } from "../hooks/reduxHooks";
import { selectCounterValue } from "../slices/counterSlice";

export const CounterDisplay = () => {
  const counter = useAppSelector(selectCounterValue);

  return <p>Count: {counter}</p>;
};
