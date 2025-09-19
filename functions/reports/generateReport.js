const supabase = require('../../utils/supabase');

exports.handler = async (event, context) => {
  // Handle CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: ''
    };
  }

  if (event.httpMethod !== 'POST') {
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

    const { reportType, parameters } = JSON.parse(event.body);

    let reportData = null;

    switch (reportType) {
      case 'employee_list':
        // Generate employee list report
        const { data: employees, error: employeesError } = await supabase
          .from('employees')
          .select('*')
          .order('name');

        if (employeesError) throw employeesError;
        reportData = employees;
        break;

      case 'attendance_summary':
        // Generate attendance summary report
        const { startDate, endDate } = parameters;
        const { data: attendance, error: attendanceError } = await supabase
          .from('attendance')
          .select('*')
          .gte('date', startDate)
          .lte('date', endDate)
          .order('date');

        if (attendanceError) throw attendanceError;
        reportData = attendance;
        break;

      case 'payroll_summary':
        // Generate payroll summary report
        const { month } = parameters;
        const { data: payroll, error: payrollError } = await supabase
          .from('payroll')
          .select('*')
          .eq('month', month)
          .order('employee_id');

        if (payrollError) throw payrollError;
        reportData = payroll;
        break;

      default:
        return {
          statusCode: 400,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ error: 'Invalid report type' })
        };
    }

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ success: true, report: reportData })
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