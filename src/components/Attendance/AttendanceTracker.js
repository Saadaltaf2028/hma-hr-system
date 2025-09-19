 import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { attendanceAPI } from '../../services/attendance';
import Header from '../Common/Header';
import Sidebar from '../Common/Sidebar';
import './Attendance.css';

function AttendanceTracker() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [todayRecord, setTodayRecord] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const data = await attendanceAPI.getAttendance();
      setAttendance(data.records);
      setTodayRecord(data.todayRecord);
      setLoading(false);
    } catch (error) {
      setError('Failed to fetch attendance data');
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    try {
      await attendanceAPI.checkIn();
      fetchAttendance(); // Refresh data
    } catch (error) {
      setError('Failed to check in');
    }
  };

  const handleCheckOut = async () => {
    try {
      await attendanceAPI.checkOut();
      fetchAttendance(); // Refresh data
    } catch (error) {
      setError('Failed to check out');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <div className="main-content">
          <h1>Attendance Tracking</h1>
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="attendance-actions">
            <div className="attendance-card">
              <h3>Today's Attendance</h3>
              <p>Date: {new Date().toLocaleDateString()}</p>
              {todayRecord ? (
                <div>
                  <p>Check In: {todayRecord.check_in || 'Not recorded'}</p>
                  <p>Check Out: {todayRecord.check_out || 'Not recorded'}</p>
                  <p>Status: {todayRecord.status}</p>
                  
                  {!todayRecord.check_out && (
                    <button onClick={handleCheckOut} className="btn-primary">
                      Check Out
                    </button>
                  )}
                </div>
              ) : (
                <div>
                  <p>No attendance recorded for today</p>
                  <button onClick={handleCheckIn} className="btn-primary">
                    Check In
                  </button>
                </div>
              )}
            </div>
          </div>
          
          <div className="attendance-history">
            <h2>Attendance History</h2>
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Check In</th>
                  <th>Check Out</th>
                  <th>Hours Worked</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map(record => (
                  <tr key={record.id}>
                    <td>{record.date}</td>
                    <td>{record.check_in || '-'}</td>
                    <td>{record.check_out || '-'}</td>
                    <td>{record.hours_worked || '-'}</td>
                    <td>
                      <span className={`status-badge ${record.status}`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AttendanceTracker;
