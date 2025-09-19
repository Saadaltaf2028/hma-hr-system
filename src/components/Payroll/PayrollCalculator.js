 import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { payrollAPI } from '../../services/payroll';
import Header from '../Common/Header';
import Sidebar from '../Common/Sidebar';
import './Payroll.css';

function PayrollCalculator() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [payrollData, setPayrollData] = useState({
    basic_salary: 0,
    allowances: 0,
    deductions: 0,
    net_salary: 0
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const data = await payrollAPI.getEmployees();
      setEmployees(data);
    } catch (error) {
      setError('Failed to fetch employees');
    }
  };

  const handleEmployeeChange = (e) => {
    const employeeId = e.target.value;
    setSelectedEmployee(employeeId);
    
    const employee = employees.find(emp => emp.id === parseInt(employeeId));
    if (employee) {
      setPayrollData({
        basic_salary: employee.salary || 0,
        allowances: 0,
        deductions: 0,
        net_salary: employee.salary || 0
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const numericValue = parseFloat(value) || 0;
    
    setPayrollData(prev => {
      const updated = {
        ...prev,
        [name]: numericValue
      };
      
      // Recalculate net salary
      updated.net_salary = updated.basic_salary + updated.allowances - updated.deductions;
      
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedEmployee) {
      setError('Please select an employee');
      return;
    }
    
    setLoading(true);
    setError('');
    setMessage('');
    
    try {
      const result = await payrollAPI.processPayroll({
        employee_id: parseInt(selectedEmployee),
        ...payrollData,
        month: new Date().toISOString().slice(0, 7) // YYYY-MM format
      });
      
      if (result.success) {
        setMessage('Payroll processed successfully');
        setSelectedEmployee('');
        setPayrollData({
          basic_salary: 0,
          allowances: 0,
          deductions: 0,
          net_salary: 0
        });
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError('Failed to process payroll');
    }
    
    setLoading(false);
  };

  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <div className="main-content">
          <h1>Payroll Processing</h1>
          
          {message && <div className="success-message">{message}</div>}
          {error && <div className="error-message">{error}</div>}
          
          <form onSubmit={handleSubmit} className="payroll-form">
            <div className="form-group">
              <label>Select Employee</label>
              <select
                value={selectedEmployee}
                onChange={handleEmployeeChange}
                required
              >
                <option value="">Select Employee</option>
                {employees.map(employee => (
                  <option key={employee.id} value={employee.id}>
                    {employee.name} - {employee.department} (${employee.salary})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Basic Salary</label>
                <input
                  type="number"
                  name="basic_salary"
                  value={payrollData.basic_salary}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Allowances</label>
                <input
                  type="number"
                  name="allowances"
                  value={payrollData.allowances}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Deductions</label>
                <input
                  type="number"
                  name="deductions"
                  value={payrollData.deductions}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Net Salary</label>
                <input
                  type="number"
                  name="net_salary"
                  value={payrollData.net_salary}
                  readOnly
                  className="read-only"
                />
              </div>
            </div>
            
            <div className="form-actions">
              <button 
                type="submit" 
                disabled={loading || !selectedEmployee}
                className="btn-primary"
              >
                {loading ? 'Processing...' : 'Process Payroll'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PayrollCalculator;
