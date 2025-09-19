import api from './api';

export const recruitmentAPI = {
  getJobs: async () => {
    try {
      const response = await api.get('/recruitment/getJobs');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch job postings');
    }
  },

  createJob: async (jobData) => {
    try {
      const response = await api.post('/recruitment/postJob', jobData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to create job posting');
    }
  },

  updateJobStatus: async (jobId, status) => {
    try {
      const response = await api.put(`/recruitment/updateJob/${jobId}`, { status });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to update job status');
    }
  },

  getApplications: async () => {
    try {
      const response = await api.get('/recruitment/getApplications');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch applications');
    }
  },

  updateApplicationStatus: async (applicationId, status) => {
    try {
      const response = await api.put(`/recruitment/updateApplication/${applicationId}`, { status });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to update application status');
    }
  },
}; 
