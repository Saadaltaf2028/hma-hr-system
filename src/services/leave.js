import api from './api';

export const leaveAPI = {
  getLeaveRequests: async () => {
    try {
      const response = await api.get('/leave/getLeaveRequests');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch leave requests');
    }
  },

  requestLeave: async (leaveData) => {
    try {
      const response = await api.post('/leave/requestLeave', leaveData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to request leave');
    }
  },

  approveLeave: async (leaveId) => {
    try {
      const response = await api.put(`/leave/manageLeave/${leaveId}`, { status: 'approved' });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to approve leave');
    }
  },

  rejectLeave: async (leaveId) => {
    try {
      const response = await api.put(`/leave/manageLeave/${leaveId}`, { status: 'rejected' });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to reject leave');
    }
  },

  getEmployeeLeaves: async (employeeId) => {
    try {
      const response = await api.get(`/leave/getEmployeeLeaves/${employeeId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch employee leaves');
    }
  },
}; 
