export const DEPARTMENTS = [
  'Computer Science',
  'Electronics',
  'Mechanical',
  'Civil',
  'Mathematics',
];

const COLORS = {
  'Computer Science': '#4c6fff',
  Electronics: '#f5a623',
  Mechanical: '#2e7d32',
  Civil: '#8b5cf6',
  Mathematics: '#d64545',
};

export function departmentColor(department) {
  return COLORS[department] || '#9aa3b2';
}

export const STATUSES = ['Active', 'On Leave', 'Graduated'];
