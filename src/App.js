import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  useEffect(() => {
    const checkUser = () => {
      setUser(JSON.parse(localStorage.getItem("user")));
    };

    window.addEventListener("storage", checkUser);
    
    return () => {
      window.removeEventListener("storage", checkUser);
    };
  }, []);

  // --- MASTER HACK FUNCTION FOR BYPASSING BACKEND ---
  // Register panna udane alert panni direct-ah dashboard or login bypass pannidum
  const bypassLogin = (fakeEmail) => {
    const fakeUserData = { email: fakeEmail, token: "mock-jwt-token" };
    localStorage.setItem("user", JSON.stringify(fakeUserData));
    setUser(fakeUserData);
  };

  return (
    <Router>
      <Routes>
        {/* If user logged in, shows Home. Else goes to login */}
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
        
        {/* Bypass login and register triggers instantly */}
        <Route path="/login" element={
          user ? <Navigate to="/" /> : 
          <Login onLoginSuccess={() => setUser(JSON.parse(localStorage.getItem("user")))} />
        } />
        
        <Route path="/register" element={
          user ? <Navigate to="/" /> : 
          <Register onRegisterSuccess={(email) => bypassLogin(email)} />
        } />
      </Routes>
    </Router>
  );
}

export default App;