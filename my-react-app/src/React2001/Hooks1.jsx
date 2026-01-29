import { useState } from "react";

export default function Hooksexample() {
  const [counter, setCounter] = useState(0);
  const [name, setName] = useState("React2001");
  const [checked, setChecked] = useState(false);
  return (
    <div>
      <h1>Counter App</h1>
      <h2>{counter}</h2>
      <button onClick={() => setCounter(counter + 1)}>Increment</button>
      <button onClick={() => setCounter(counter - 1)}>Decrement</button>
        <br />
        

      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      <br/>
      <span>Accept Terms and Conditions</span>

      <h3>Name:{name}</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
}
