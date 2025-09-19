 import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Header.css';

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="app-header">
      <div className="header-left">
        <h1>HMA ASSOCIATES & CO.</h1>
        <span>HR Management System</span>
      </div>
      
      <div className="header-right">
        <div className="user-info">
          <span>Welcome, {user?.name}</span>
          <span className="user-role">({user?.role})</span>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
