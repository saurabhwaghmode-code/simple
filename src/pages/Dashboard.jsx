import { Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import { departmentColor } from '../utils/departments';

export default function Dashboard() {
  const { students } = useStudents();

  const total = students.length;
  const active = students.filter((s) => s.status === 'Active').length;
  const onLeave = students.filter((s) => s.status === 'On Leave').length;
  const avgGpa =
    total > 0
      ? (students.reduce((sum, s) => sum + Number(s.gpa || 0), 0) / total).toFixed(2)
      : '0.00';

  const recent = [...students].slice(-5).reverse();

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Overview</p>
          <h1 className="page-title">Dashboard</h1>
        </div>
        <Link to="/students/new" className="btn btn-primary">
          + Add Student
        </Link>
      </div>

      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total students</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{active}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{onLeave}</div>
          <div className="stat-label">On leave</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{avgGpa}</div>
          <div className="stat-label">Average GPA</div>
        </div>
      </div>

      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, marginBottom: 12 }}>
        Recently added
      </h2>

      {/* Conditional rendering: empty state vs list */}
      {recent.length === 0 ? (
        <div className="empty-state">
          <h3>No students yet</h3>
          <p>Add your first student to see them appear here.</p>
        </div>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((student) => (
              <tr key={student.id}>
                <td>
                  <Link to={`/students/${student.id}`} className="id-badge">
                    {student.id}
                  </Link>
                </td>
                <td>{student.name}</td>
                <td>
                  <span className="dept-stripe">
                    <span
                      className="dept-dot"
                      style={{ background: departmentColor(student.department) }}
                    />
                    {student.department}
                  </span>
                </td>
                <td>
                  <span
                    className={`status-chip status-${student.status.replace(' ', '-')}`}
                  >
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
