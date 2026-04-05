import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [role, setRole] = useState("viewer");

  return (
    <div>
      <Navbar role={role} setRole={setRole} />
      <Dashboard role={role} />
    </div>
  );
}

export default App;