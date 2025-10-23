import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok && data.user.isAdmin) {
      localStorage.setItem("token", data.token);
      navigate("/admin");
    } else {
      alert(data.message || "Not authorized as admin");
    }
  };

  return (
    <form onSubmit={handleLogin} style={{ maxWidth: 350, margin: "40px auto", background: "#f5f6fa", padding: 28, borderRadius: 14 }}>
      <h2>Admin Login</h2>
      <input placeholder="Admin Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      <button type="submit">Login as Admin</button>
    </form>
  );
}

export default AdminLogin;
