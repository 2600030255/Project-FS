import { useRef } from "react";

function App() {
  const statusRef = useRef();
  const messageRef = useRef();

  const updateStatus = () => {
    statusRef.current.innerText = "Product Out of Stock";
    statusRef.current.style.color = "red";
    messageRef.current.innerText = "Delivery MayBe Available Tomorrow";
    messageRef.current.style.color = "green";
  };

  return (
    <div>
      <h2 ref={statusRef}>Product Available</h2>

      <p ref={messageRef}>Delivery Available Today</p>

      <button onClick={updateStatus}>Update Status</button>
    </div>
  );
}

export default App;
