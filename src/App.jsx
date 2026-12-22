import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  console.log("Step 1");

  useEffect(() => {
    console.log(`Step 3: useEffect runs because count ${count} changed`);
  }, [count]);

  return (
    <div>
      <h1>Step 2: Count = {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default App;

