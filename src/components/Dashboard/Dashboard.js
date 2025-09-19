 import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../Common/Header';
import Sidebar from '../Common/Sidebar';
import './Dashboard.css';

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <div className="main-content">
          <h1>Welcome, {user?.name}</h1>
          <div className="dashboard-cards">
            <div className="dashboard-card">
              <h3>Employees</h3>
              <p>Total: 142</p>
              <p>New this month: 5</p>
            </div>
            <div className="dashboard-card">
              <h3>Attendance</h3>
              <p>Today: 94%</p>
              <p>This month: 92%</p>
            </div>
            <div className="dashboard-card">
              <h3>Leave Requests</h3>
              <p>Pending: 8</p>
              <p>Approved this month: 12</p>
            </div>
            <div className="dashboard-card">
              <h3>Recruitment</h3>
              <p>Open positions: 7</p>
              <p>New applications: 15</p>
            </div>
          </div>
          
          <div className="recent-activities">
            <h2>Recent Activities</h2>
            <ul>
              <li>John Doe requested leave (Pending approval)</li>
              <li>Jane Smith updated her profile information</li>
              <li>New job posting: Senior Developer</li>
              <li>Payroll processed for March 2023</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
