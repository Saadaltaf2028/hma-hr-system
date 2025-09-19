import api from './api';

export const payrollAPI = {
  getEmployees: async () => {
    try {
      const response = await api.get('/payroll/getEmployees');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch employees');
    }
  },

  processPayroll: async (payrollData) => {
    try {
      const response = await api.post('/payroll/calculatePayroll', payrollData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to process payroll');
    }
  },

  getPayrollHistory: async () => {
    try {
      const response = await api.get('/payroll/getPayrollHistory');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch payroll history');
    }
  },

  getEmployeePayroll: async (employeeId) => {
    try {
      const response = await api.get(`/payroll/getEmployeePayroll/${employeeId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch employee payroll');
    }
  },
}; 
