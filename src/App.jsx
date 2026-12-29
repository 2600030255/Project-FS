function App() {
  const isLoggedIn = true;
 
  return (
    <div>
      <h2>Student Portal</h2>
      {isLoggedIn
        ? <p>Welcome to Student Dashboard</p>
        : <p>Please log in to continue</p>
      }
    </div>
  );
}
 
export default App;
