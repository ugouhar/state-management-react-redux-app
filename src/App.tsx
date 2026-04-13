import { CounterControl } from "./components/CounterControl";
import { CounterDisplay } from "./components/CounterDisplay";

export default function App() {
  return (
    <div>
      <h1>Redux connected</h1>
      <CounterDisplay />
      <CounterControl />
    </div>
  );
}
