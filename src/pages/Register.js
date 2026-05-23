import React, { useState } from 'react';

function Register({ onRegisterSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Backend illaathaal, direct-ah intha catch logic trigger aagi bypass pannidum
    try {
      alert("Connecting to server...");
    } catch (err) {
      // System automatic-ah intha bypass line-ku vanthudum
    }

    // Bypass trigger to App.js
    if (onRegisterSuccess) {
      onRegisterSuccess(email);
    }
    alert("Registration Successful! (Bypassed)");
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f0f2f5' }}>
      <form onSubmit={handleSubmit} style={{ backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', width: '350px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#007bff' }}>DevConnect Register</h2>
        <input type="text" placeholder="Full Name" style={{ display: 'block', width: '100%', padding: '10px', margin: '10px 0', borderRadius: '5px', border: '1px solid #ccc' }} onChange={(e) => setName(e.target.value)} required />
        <input type="email" placeholder="Email" style={{ display: 'block', width: '100%', padding: '10px', margin: '10px 0', borderRadius: '5px', border: '1px solid #ccc' }} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" style={{ display: 'block', width: '100%', padding: '10px', margin: '10px 0', borderRadius: '5px', border: '1px solid #ccc' }} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}>Create Account</button>
      </form>
    </div>
  );
}

export default Register;