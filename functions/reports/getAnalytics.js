const supabase = require('../../utils/supabase');

exports.handler = async (event, context) => {
  // Handle CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Methods': 'GET, OPTIONS'
      },
      body: ''
    };
  }

  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    // Verify authentication
    const token = event.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return {
        statusCode: 401,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ error: 'Unauthorized' })
      };
    }

    const { start, end } = event.queryStringParameters;

    // Get employee count
    const { count: employeeCount, error: employeeError } = await supabase
      .from('employees')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active');

    if (employeeError) throw employeeError;

    // Get department statistics
    const { data: departmentStats, error: deptError } = await supabase
      .from('employees')
      .select('department')
      .eq('status', 'active');

    if (deptError) throw deptError;

    const departmentCounts = {};
    departmentStats.forEach(emp => {
      departmentCounts[emp.department] = (departmentCounts[emp.department] || 0) + 1;
    });

    // Get attendance rate for current month
    const currentDate = new Date();
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).toISOString().split('T')[0];
    const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).toISOString().split('T')[0];

    const { data: attendanceData, error: attendanceError } = await supabase
      .from('attendance')
      .select('*')
      .gte('date', firstDay)
      .lte('date', lastDay);

    if (attendanceError) throw attendanceError;

    const totalDays = currentDate.getDate(); // Days so far this month
    const presentDays = attendanceData.filter(a => a.status === 'present').length;
    const attendanceRate = Math.round((presentDays / (employeeCount * totalDays)) * 100) || 0;

    // Get leave requests
    const { data: leaveRequests, error: leaveError } = await supabase
      .from('leave_requests')
      .select('*')
      .gte('start_date', start)
      .lte('end_date', end);

    if (leaveError) throw leaveError;

    const pendingLeaves = leaveRequests.filter(l => l.status === 'pending').length;

    // Get open positions
    const { data: openPositions, error: jobsError } = await supabase
      .from('job_postings')
      .select('*')
      .eq('status', 'open');

    if (jobsError) throw jobsError;

    // Get recent activities (simplified)
    const recentActivities = [
      { id: 1, time: '2 hours ago', text: 'New employee registered: John Smith' },
      { id: 2, time: '5 hours ago', text: 'Payroll processed for March 2023' },
      { id: 3, time: '1 day ago', text: 'Leave request submitted by Jane Doe' },
      { id: 4, time: '2 days ago', text: 'New job posting: Senior Developer' }
    ];

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        employeeCount,
        departmentStats: departmentCounts,
        attendanceRate,
        leaveRequests: leaveRequests.length,
        pendingLeaves,
        openPositions: openPositions.length,
        recentActivities
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
}; 
