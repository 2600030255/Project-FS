import { useNavigation } from "react-router-dom";

function App() {
  const navigation = useNavigation();

  return (
    <div>
      <h2>Navigation Example</h2>

      {navigation.state === "idle" ? (
        <p>Page Ready</p>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
export default App;
