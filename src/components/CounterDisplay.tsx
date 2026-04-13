import { useSelector } from "react-redux";
import { State } from "../types/store";

export const CounterDisplay = () => {
  const counter = useSelector((state: State) => state.counter.value);

  return <p>Count: {counter}</p>;
};
