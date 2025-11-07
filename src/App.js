import React, { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [user, setUser] = useState(localStorage.getItem("currentUser") || "");

  const handleLogin = (username) => {
    localStorage.setItem("currentUser", username);
    setUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser("");
  };

  return user ? (
    <Dashboard user={user} onLogout={handleLogout} />
  ) : (
    <Login onLogin={handleLogin} />
  );
}

export default App;
