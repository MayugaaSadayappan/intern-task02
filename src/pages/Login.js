import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
      localStorage.setItem("user", JSON.stringify(res.data));
      window.location.href = "/"; // Direct-ah modern feed page-க்கு போகும்
    } catch (err) {
      alert("Wrong Credentials or User Not Found!");
    }
  };

  return (
    <div style={{ 
      backgroundColor: "#f0f2f5", 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      fontFamily: "'Segoe UI', Roboto, sans-serif",
      padding: "20px"
    }}>
      <div style={{ 
        background: "#ffffff", 
        padding: "40px 30px", 
        borderRadius: "20px", 
        boxShadow: "0 10px 25px rgba(0,0,0,0.05)", 
        width: "100%", 
        maxWidth: "400px",
        textAlign: "center"
      }}>
        <h2 style={{ color: "#1877f2", fontSize: "32px", fontWeight: "800", margin: "0 0 8px 0", letterSpacing: "-1px" }}>
          🚀 DevConnect
        </h2>
        <p style={{ color: "#65676b", fontSize: "15px", margin: "0 0 30px 0", fontWeight: "500" }}>
          Welcome back! Please login to your account.
        </p>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <input 
            type="email" 
            placeholder="Email Address" 
            required
            style={{ 
              padding: "14px 16px", 
              borderRadius: "12px", 
              border: "1px solid #e4e6eb", 
              backgroundColor: "#f8f9fa",
              fontSize: "15px",
              outline: "none"
            }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password" 
            required
            style={{ 
              padding: "14px 16px", 
              borderRadius: "12px", 
              border: "1px solid #e4e6eb", 
              backgroundColor: "#f8f9fa",
              fontSize: "15px",
              outline: "none"
            }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" style={{ 
            background: "#1877f2", 
            color: "white", 
            border: "none", 
            padding: "14px", 
            borderRadius: "12px", 
            cursor: "pointer", 
            fontWeight: "600",
            fontSize: "16px",
            boxShadow: "0 4px 12px rgba(24, 119, 242, 0.25)",
            marginTop: "10px",
            transition: "all 0.2s ease"
          }}>
            Log In
          </button>
        </form>

        <div style={{ marginTop: "25px", borderTop: "1px solid #f0f2f5", paddingTop: "20px" }}>
          <p style={{ color: "#65676b", fontSize: "14px", margin: 0 }}>
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "#1877f2", textDecoration: "none", fontWeight: "600" }}>
              Sign Up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}