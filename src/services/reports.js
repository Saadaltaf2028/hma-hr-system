import api from './api';

export const reportsAPI = {
  getAnalytics: async (dateRange) => {
    try {
      const response = await api.get('/reports/getAnalytics', {
        params: dateRange
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch analytics');
    }
  },

  generateReport: async (reportType, parameters) => {
    try {
      const response = await api.post('/reports/generateReport', {
        reportType,
        parameters
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to generate report');
    }
  },

  exportData: async (dataType, format) => {
    try {
      const response = await api.get('/reports/exportData', {
        params: { dataType, format },
        responseType: 'blob'
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to export data');
    }
  },
}; 
