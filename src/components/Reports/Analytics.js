 import React, { useState, useEffect } from 'react';
import { reportsAPI } from '../../services/reports';
import Header from '../Common/Header';
import Sidebar from '../Common/Sidebar';
import './Reports.css';

function Analytics() {
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const fetchAnalytics = async () => {
    try {
      const data = await reportsAPI.getAnalytics(dateRange);
      setAnalytics(data);
      setLoading(false);
    } catch (error) {
      setError('Failed to fetch analytics data');
      setLoading(false);
    }
  };

  const handleDateChange = (e) => {
    setDateRange({
      ...dateRange,
      [e.target.name]: e.target.value
    });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <div className="main-content">
          <div className="page-header">
            <h1>Reports & Analytics</h1>
            <div className="date-filter">
              <label>From:</label>
              <input
                type="date"
                name="start"
                value={dateRange.start}
                onChange={handleDateChange}
              />
              <label>To:</label>
              <input
                type="date"
                name="end"
                value={dateRange.end}
                onChange={handleDateChange}
              />
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}
          
          <div className="analytics-dashboard">
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Employees</h3>
                <p className="stat-number">{analytics.employeeCount || 0}</p>
                <p className="stat-label">Across all departments</p>
              </div>
              
              <div className="stat-card">
                <h3>Attendance Rate</h3>
                <p className="stat-number">{analytics.attendanceRate || 0}%</p>
                <p className="stat-label">Current month</p>
              </div>
              
              <div className="stat-card">
                <h3>Leave Requests</h3>
                <p className="stat-number">{analytics.leaveRequests || 0}</p>
                <p className="stat-label">Pending: {analytics.pendingLeaves || 0}</p>
              </div>
              
              <div className="stat-card">
                <h3>Hiring</h3>
                <p className="stat-number">{analytics.openPositions || 0}</p>
                <p className="stat-label">Open positions</p>
              </div>
            </div>
            
            <div className="report-sections">
              <div className="report-section">
                <h3>Department Distribution</h3>
                <div className="department-chart">
                  {analytics.departmentStats && Object.entries(analytics.departmentStats).map(([dept, count]) => (
                    <div key={dept} className="department-bar">
                      <span className="dept-name">{dept}</span>
                      <div className="bar-container">
                        <div 
                          className="bar" 
                          style={{ width: `${(count / analytics.employeeCount) * 100}%` }}
                        ></div>
                      </div>
                      <span className="dept-count">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="report-section">
                <h3>Recent Activities</h3>
                <ul className="activity-list">
                  {analytics.recentActivities && analytics.recentActivities.map(activity => (
                    <li key={activity.id} className="activity-item">
                      <span className="activity-time">{activity.time}</span>
                      <span className="activity-text">{activity.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="data-export">
              <h3>Export Data</h3>
              <div className="export-options">
                <button className="btn-primary">Export Employee Data</button>
                <button className="btn-primary">Export Attendance Report</button>
                <button className="btn-primary">Export Payroll Summary</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
