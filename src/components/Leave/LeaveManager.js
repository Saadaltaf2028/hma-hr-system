 import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { leaveAPI } from '../../services/leave';
import Header from '../Common/Header';
import Sidebar from '../Common/Sidebar';
import './LeaveManagement.css';

function LeaveManager() {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchLeaveRequests();
  }, []);

  const fetchLeaveRequests = async () => {
    try {
      const data = await leaveAPI.getLeaveRequests();
      setLeaveRequests(data);
      setLoading(false);
    } catch (error) {
      setError('Failed to fetch leave requests');
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await leaveAPI.approveLeave(id);
      setLeaveRequests(leaveRequests.map(request => 
        request.id === id ? { ...request, status: 'approved' } : request
      ));
    } catch (error) {
      setError('Failed to approve leave request');
    }
  };

  const handleReject = async (id) => {
    try {
      await leaveAPI.rejectLeave(id);
      setLeaveRequests(leaveRequests.map(request => 
        request.id === id ? { ...request, status: 'rejected' } : request
      ));
    } catch (error) {
      setError('Failed to reject leave request');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <div className="main-content">
          <h1>Leave Management</h1>
          
          <div className="leave-requests-table">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.map(request => (
                  <tr key={request.id}>
                    <td>{request.employee_name}</td>
                    <td>{request.leave_type}</td>
                    <td>{request.start_date}</td>
                    <td>{request.end_date}</td>
                    <td>{request.reason}</td>
                    <td>
                      <span className={`status-badge ${request.status}`}>
                        {request.status}
                      </span>
                    </td>
                    <td>
                      {request.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => handleApprove(request.id)}
                            className="btn-approve"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleReject(request.id)}
                            className="btn-reject"
                          >
                            Reject
                          </button>
                        </>
                      )}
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

export default LeaveManager;
