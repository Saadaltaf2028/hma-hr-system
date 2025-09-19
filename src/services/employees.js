import api from './api';

export const employeeAPI = {
  getEmployees: async () => {
    try {
      const response = await api.get('/employees/getEmployees');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch employees');
    }
  },

  getEmployee: async (id) => {
    try {
      const response = await api.get(`/employees/getEmployee/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch employee');
    }
  },

  addEmployee: async (employeeData) => {
    try {
      const response = await api.post('/employees/addEmployee', employeeData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to add employee');
    }
  },

  updateEmployee: async (id, employeeData) => {
    try {
      const response = await api.put(`/employees/updateEmployee/${id}`, employeeData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to update employee');
    }
  },

  deleteEmployee: async (id) => {
    try {
      const response = await api.delete(`/employees/deleteEmployee/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to delete employee');
    }
  },
}; 
