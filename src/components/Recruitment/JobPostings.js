import React, { useState, useEffect } from 'react';
import { recruitmentAPI } from '../../services/recruitment';
import Header from '../Common/Header';
import Sidebar from '../Common/Sidebar';
import './Recruitment.css';

function JobPostings() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    description: '',
    requirements: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [jobsData, applicationsData] = await Promise.all([
        recruitmentAPI.getJobs(),
        recruitmentAPI.getApplications()
      ]);
      
      setJobs(jobsData);
      setApplications(applicationsData);
      setLoading(false);
    } catch (error) {
      setError('Failed to fetch data');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await recruitmentAPI.createJob(formData);
      setShowForm(false);
      setFormData({
        title: '',
        department: '',
        description: '',
        requirements: ''
      });
      fetchData(); // Refresh data
    } catch (error) {
      setError('Failed to create job posting');
    }
    
    setLoading(false);
  };

  const toggleJobStatus = async (id, currentStatus) => {
    try {
      await recruitmentAPI.updateJobStatus(id, currentStatus === 'open' ? 'closed' : 'open');
      fetchData(); // Refresh data
    } catch (error) {
      setError('Failed to update job status');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <div className="main-content">
          <div className="page-header">
            <h1>Recruitment Management</h1>
            <button 
              onClick={() => setShowForm(!showForm)}
              className="btn-primary"
            >
              {showForm ? 'Cancel' : 'Create Job Posting'}
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}
          
          {showForm && (
            <div className="job-form-container">
              <h2>Create New Job Posting</h2>
              <form onSubmit={handleSubmit} className="job-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Job Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Department</label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Department</option>
                      <option value="HR">Human Resources</option>
                      <option value="IT">Information Technology</option>
                      <option value="Finance">Finance</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Operations">Operations</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Job Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    required
                  ></textarea>
                </div>
                
                <div className="form-group">
                  <label>Requirements</label>
                  <textarea
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    rows="4"
                    required
                  ></textarea>
                </div>
                
                <div className="form-actions">
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="btn-primary"
                  >
                    {loading ? 'Creating...' : 'Create Job Posting'}
                  </button>
                </div>
              </form>
            </div>
          )}
          
          <div className="recruitment-dashboard">
            <div className="stats-cards">
              <div className="stat-card">
                <h3>Open Positions</h3>
                <p>{jobs.filter(job => job.status === 'open').length}</p>
              </div>
              <div className="stat-card">
                <h3>Total Applications</h3>
                <p>{applications.length}</p>
              </div>
              <div className="stat-card">
                <h3>New Applications</h3>
                <p>{applications.filter(app => app.status === 'new').length}</p>
              </div>
            </div>
            
            <div className="jobs-section">
              <h2>Job Postings</h2>
              <div className="jobs-list">
                {jobs.map(job => (
                  <div key={job.id} className="job-card">
                    <div className="job-header">
                      <h3>{job.title}</h3>
                      <span className={`status-badge ${job.status}`}>
                        {job.status}
                      </span>
                    </div>
                    <p className="job-department">{job.department}</p>
                    <p className="job-description">{job.description.substring(0, 100)}...</p>
                    <div className="job-actions">
                      <button 
                        onClick={() => toggleJobStatus(job.id, job.status)}
                        className={job.status === 'open' ? 'btn-secondary' : 'btn-primary'}
                      >
                        {job.status === 'open' ? 'Close' : 'Open'} Position
                      </button>
                      <span className="applications-count">
                        {applications.filter(app => app.job_id === job.id).length} Applications
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobPostings; 
