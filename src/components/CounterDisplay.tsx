import { useAppSelector } from "../hooks/reduxHooks";

export const CounterDisplay = () => {
  const counter = useAppSelector((state) => state.counter.value);

  return <p>Count: {counter}</p>;
};
