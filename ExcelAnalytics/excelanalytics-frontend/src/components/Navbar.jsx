import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const isLoggedIn = !!localStorage.getItem('userId');
  const role = localStorage.getItem('role');
  const userName = localStorage.getItem('userName');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">📊 ExcelAnalytics</Link>

      <div className="ml-auto d-flex align-items-center gap-2">
        {isLoggedIn ? (
          <>
            <span className="text-white me-2">👤 {userName}</span>

            {role === 'admin' ? (
              <Link to="/admin" className="btn btn-warning">Admin Dashboard</Link>
            ) : (
              <>
                <Link to="/upload" className="btn btn-info me-2">Upload</Link>
                <Link to="/history" className="btn btn-secondary">History</Link>
              </>
            )}

            <button onClick={handleLogout} className="btn btn-danger">Logout</button>
          </>
        ) : (
          <>
            <Link to="/Login" className="btn btn-primary">Login</Link>
            <Link to="/register" className="btn btn-success">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
