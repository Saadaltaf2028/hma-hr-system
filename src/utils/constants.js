// User roles
export const USER_ROLES = {
  ADMIN: 'admin',
  HR: 'hr',
  EMPLOYEE: 'employee'
};

// Leave types
export const LEAVE_TYPES = {
  SICK: 'sick',
  VACATION: 'vacation',
  PERSONAL: 'personal',
  MATERNITY: 'maternity',
  PATERNITY: 'paternity'
};

// Leave type labels
export const LEAVE_TYPE_LABELS = {
  [LEAVE_TYPES.SICK]: 'Sick Leave',
  [LEAVE_TYPES.VACATION]: 'Vacation',
  [LEAVE_TYPES.PERSONAL]: 'Personal',
  [LEAVE_TYPES.MATERNITY]: 'Maternity Leave',
  [LEAVE_TYPES.PATERNITY]: 'Paternity Leave'
};

// Employee statuses
export const EMPLOYEE_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  ON_LEAVE: 'on_leave'
};

// Employee status labels
export const EMPLOYEE_STATUS_LABELS = {
  [EMPLOYEE_STATUS.ACTIVE]: 'Active',
  [EMPLOYEE_STATUS.INACTIVE]: 'Inactive',
  [EMPLOYEE_STATUS.ON_LEAVE]: 'On Leave'
};

// Leave statuses
export const LEAVE_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected'
};

// Leave status labels
export const LEAVE_STATUS_LABELS = {
  [LEAVE_STATUS.PENDING]: 'Pending',
  [LEAVE_STATUS.APPROVED]: 'Approved',
  [LEAVE_STATUS.REJECTED]: 'Rejected'
};

// Departments
export const DEPARTMENTS = [
  'Human Resources',
  'Information Technology',
  'Finance',
  'Marketing',
  'Operations',
  'Sales',
  'Customer Service',
  'Research & Development'
];

// Job statuses
export const JOB_STATUS = {
  OPEN: 'open',
  CLOSED: 'closed'
};

// Application statuses
export const APPLICATION_STATUS = {
  NEW: 'new',
  REVIEWED: 'reviewed',
  INTERVIEW: 'interview',
  OFFER: 'offer',
  HIRED: 'hired',
  REJECTED: 'rejected'
};

// Payroll statuses
export const PAYROLL_STATUS = {
  PENDING: 'pending',
  PROCESSED: 'processed',
  PAID: 'paid'
};

// Table page sizes
export const PAGE_SIZES = [10, 25, 50, 100];

// Default date format
export const DATE_FORMAT = 'YYYY-MM-DD';

// Default page size
export const DEFAULT_PAGE_SIZE = 10; 
