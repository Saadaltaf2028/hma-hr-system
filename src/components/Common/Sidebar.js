import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Sidebar.css';

function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div className="sidebar">
      <nav className="sidebar-nav">
        <ul>
          <li>
            <Link to="/" className={isActive('/')}>
              <i className="fas fa-tachometer-alt"></i>
              <span>Dashboard</span>
            </Link>
          </li>
          
          {(user.role === 'admin' || user.role === 'hr') && (
            <>
              <li>
                <Link to="/employees" className={isActive('/employees')}>
                  <i className="fas fa-users"></i>
                  <span>Employees</span>
                </Link>
              </li>
              
              <li>
                <Link to="/attendance" className={isActive('/attendance')}>
                  <i className="fas fa-calendar-check"></i>
                  <span>Attendance</span>
                </Link>
              </li>
              
              <li>
                <Link to="/leave-management" className={isActive('/leave-management')}>
                  <i className="fas fa-calendar-minus"></i>
                  <span>Leave Management</span>
                </Link>
              </li>
              
              <li>
                <Link to="/payroll" className={isActive('/payroll')}>
                  <i className="fas fa-money-check"></i>
                  <span>Payroll</span>
                </Link>
              </li>
              
              <li>
                <Link to="/recruitment" className={isActive('/recruitment')}>
                  <i className="fas fa-briefcase"></i>
                  <span>Recruitment</span>
                </Link>
              </li>
              
              <li>
                <Link to="/reports" className={isActive('/reports')}>
                  <i className="fas fa-chart-bar"></i>
                  <span>Reports</span>
                </Link>
              </li>
            </>
          )}
          
          {user.role === 'employee' && (
            <>
              <li>
                <Link to="/attendance" className={isActive('/attendance')}>
                  <i className="fas fa-calendar-check"></i>
                  <span>My Attendance</span>
                </Link>
              </li>
              
              <li>
                <Link to="/leave" className={isActive('/leave')}>
                  <i className="fas fa-calendar-minus"></i>
                  <span>Request Leave</span>
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar; 
