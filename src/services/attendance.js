import api from './api';

export const attendanceAPI = {
  getAttendance: async () => {
    try {
      const response = await api.get('/attendance/getAttendance');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch attendance data');
    }
  },

  checkIn: async () => {
    try {
      const response = await api.post('/attendance/recordAttendance', { type: 'check_in' });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to check in');
    }
  },

  checkOut: async () => {
    try {
      const response = await api.post('/attendance/recordAttendance', { type: 'check_out' });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to check out');
    }
  },

  getEmployeeAttendance: async (employeeId) => {
    try {
      const response = await api.get(`/attendance/getEmployeeAttendance/${employeeId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch employee attendance');
    }
  },
}; 
