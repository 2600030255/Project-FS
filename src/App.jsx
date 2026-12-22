import { useState } from "react";

function App() {
  const [name, setName] = useState("Student");

  return (
    <div>
      <h1>{name}</h1>
      <button onClick={() => setName("Lakshmi")}>Change Name</button>
    </div>
  );
}
export default App;
