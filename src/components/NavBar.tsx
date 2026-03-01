import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🎯 Recruiting Portal
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/roles" className={`nav-link ${isActive('/roles') ? 'active' : ''}`}>
            Open Roles
          </Link>
          
          {user ? (
            <>
              {user.role === 'recruiter' && (
                <Link
                  to="/recruiter-dashboard"
                  className={`nav-link ${isActive('/recruiter-dashboard') ? 'active' : ''}`}
                >
                  Recruiter Dashboard
                </Link>
              )}
              {user.role === 'hiring-manager' && (
                <Link
                  to="/manager-dashboard"
                  className={`nav-link ${isActive('/manager-dashboard') ? 'active' : ''}`}
                >
                  Hiring Manager Dashboard
                </Link>
              )}
              <span className="nav-user-info">
                {user.username} ({user.role === 'recruiter' ? 'Recruiter' : 'Hiring Manager'})
              </span>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className={`nav-link ${isActive('/login') ? 'active' : ''}`}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}