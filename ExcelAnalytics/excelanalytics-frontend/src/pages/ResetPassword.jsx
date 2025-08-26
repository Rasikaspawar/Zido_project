import React, { useState } from 'react';
import axios from 'axios';

export default function ResetPassword() {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/reset-password', {
        email,
        newPassword,
      });
      setMessage('✅ Password reset successful');
    } catch {
      setMessage('❌ Password reset failed');
    }
  };

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-danger bg-opacity-50">
      <div className="card p-4 shadow" style={{ minWidth: '350px' }}>
        <h3 className="text-center mb-3">🔐 Reset Password</h3>
        <form onSubmit={handleReset}>
          <input
            className="form-control mb-3"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="form-control mb-3"
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary w-100">
            Reset Password
          </button>
        </form>
        {message && (
          <div className="text-center mt-3 text-success">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
