import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/login', {
        email,
        password,
      });

      localStorage.setItem('userId', res.data.userId);
      localStorage.setItem('userName', res.data.name);
      localStorage.setItem('role', res.data.role);

      alert('✅ Login Successful');
      navigate(res.data.role === 'admin' ? '/admin' : '/upload');
    } catch {
      alert('❌ Invalid credentials');
    }
  };

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-danger bg-opacity-50">
      <div className="card p-4 shadow" style={{ minWidth: '350px' }}>
        <h3 className="text-center mb-3">🔐 Login</h3>
        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            className="form-control mb-3"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-success w-100">Login</button>
        </form>
        <div className="mt-3 text-center">
          <Link to="/reset-password" className="text-danger">🔑 Forgot Password?</Link>
        </div>
      </div>
    </div>
  );
}
