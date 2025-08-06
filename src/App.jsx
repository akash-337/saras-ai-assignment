import TimelineStepper from "./components/TimelineStepper";
import { steps } from "./data";

function App() {
  return (
    <div>
      <TimelineStepper steps={steps} />
    </div>
  );
}

export default App;
